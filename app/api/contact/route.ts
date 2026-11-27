import { Resend } from "resend";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  website?: string; // honeypot
};

const MAX_BODY_BYTES = 8_000;
const MAX_FALLBACK_KEYS = 10_000;
const ALLOWED_FIELDS = new Set(["name", "email", "message", "website"]);

function parsePayload(value: unknown): ContactPayload | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((key) => !ALLOWED_FIELDS.has(key))) return null;
  if (
    typeof record.name !== "string" ||
    typeof record.email !== "string" ||
    typeof record.message !== "string"
  ) {
    return null;
  }
  if (record.website !== undefined && typeof record.website !== "string") return null;
  return {
    name: record.name,
    email: record.email,
    message: record.message,
    website: record.website,
  };
}

function getClientIp(request: Request): string {
  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  return ip.slice(0, 64);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const CONTROL_CHARS = /[\u0000-\u001F\u007F]/;
const CONTROL_CHARS_ALLOWING_BREAKS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

let ratelimit: Ratelimit | null = null;

try {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    ratelimit = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, "60 s"),
      analytics: false,
      prefix: "portfolio",
    });
  }
} catch {
  // fallback: in-memory rate limiting below
}

const FALLBACK_WINDOW_MS = 60_000;
const FALLBACK_MAX_REQUESTS = 5;
const fallbackStore: Map<string, number[]> = new Map();

async function checkRateLimit(key: string): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  if (ratelimit) {
    try {
      const { success, reset } = await ratelimit.limit(key);
      if (success) return { allowed: true, retryAfterSeconds: 0 };
      const retryAfterSeconds = Math.max(1, Math.ceil((reset - Date.now()) / 1000));
      return { allowed: false, retryAfterSeconds };
    } catch {
      ratelimit = null;
    }
  }

  const now = Date.now();
  const windowStart = now - FALLBACK_WINDOW_MS;
  const existing = fallbackStore.get(key) ?? [];
  const fresh = existing.filter(ts => ts > windowStart);
  fresh.push(now);
  if (!fallbackStore.has(key) && fallbackStore.size >= MAX_FALLBACK_KEYS) {
    fallbackStore.clear();
  }
  fallbackStore.set(key, fresh);

  if (fresh.length <= FALLBACK_MAX_REQUESTS) {
    return { allowed: true, retryAfterSeconds: 0 };
  }

  const oldest = fresh[0] ?? now;
  const retryAfterSeconds = Math.max(1, Math.ceil((oldest + FALLBACK_WINDOW_MS - now) / 1000));
  return { allowed: false, retryAfterSeconds };
}

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return Response.json(
      { ok: false, error: "No se pudo enviar el mensaje. Probá de nuevo más tarde." },
      { status: 500 }
    );
  }

  const ip = getClientIp(request);
  const { allowed, retryAfterSeconds } = await checkRateLimit(ip);
  if (!allowed) {
    return Response.json(
      { ok: false, error: "Demasiados mensajes. Probá de nuevo en un minuto." },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSeconds) },
      }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: "Mensaje demasiado grande." }, { status: 413 });
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return Response.json({ ok: false, error: "Cuerpo inválido." }, { status: 400 });
  }
  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: "Mensaje demasiado grande." }, { status: 413 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "Cuerpo inválido." }, { status: 400 });
  }

  const payload = parsePayload(parsed);
  if (!payload) {
    return Response.json({ ok: false, error: "Campos inválidos." }, { status: 400 });
  }

  const name = payload.name.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();
  const website = (payload.website ?? "").trim();

  if (
    CONTROL_CHARS.test(name) ||
    CONTROL_CHARS.test(email) ||
    CONTROL_CHARS_ALLOWING_BREAKS.test(message)
  ) {
    return Response.json({ ok: false, error: "Campos inválidos." }, { status: 400 });
  }

  // Honeypot: bots often fill hidden fields.
  if (website.length > 0) {
    return Response.json({ ok: true }, { status: 200 });
  }

  if (name.length < 2 || name.length > 80) {
    return Response.json({ ok: false, error: "Nombre inválido." }, { status: 400 });
  }
  if (!isValidEmail(email) || email.length > 254) {
    return Response.json({ ok: false, error: "Email inválido." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 2000) {
    return Response.json({ ok: false, error: "Mensaje inválido." }, { status: 400 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const to = process.env.CONTACT_TO_EMAIL?.trim() || "delivered@resend.dev";
  const from = process.env.CONTACT_FROM || "Acme <onboarding@resend.dev>";

  const subject = `Nuevo mensaje de contacto: ${name.replace(/[\r\n]+/g, " ").slice(0, 80)}`;
  const html = `
    <div style="font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial;">
      <h2 style="margin:0 0 12px 0;">Nuevo mensaje de contacto</h2>
      <p style="margin:0 0 8px 0;"><strong>Nombre:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 8px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin:16px 0 8px 0;"><strong>Mensaje:</strong></p>
      <pre style="margin:0;white-space:pre-wrap;word-wrap:break-word;background:#f6f6f6;padding:12px;border-radius:8px;">${escapeHtml(
        message
      )}</pre>
    </div>
  `;

  let data: { id?: string } | null = null;
  try {
    const result = await resend.emails.send({
      from,
      to: [to],
      subject,
      html,
      replyTo: email,
      headers: {
        "X-Contact-Form": "portfolio-dev",
      },
    });
    data = result.data;
    if (result.error) {
      return Response.json(
        { ok: false, error: "No se pudo enviar el mensaje. Probá de nuevo más tarde." },
        { status: 502 }
      );
    }
  } catch {
    return Response.json(
      { ok: false, error: "No se pudo enviar el mensaje. Probá de nuevo más tarde." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true, id: data?.id }, { status: 200 });
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
