# Portfolio-Dev — Roadmap de implementación

## Estado

- `ci`: HECHO — `.github/workflows/lighthouse.yml` con build/lint/test/perf gates.
- `automation`: HECHO — `aut_21d93b9fe0010BRhk7pfHpg2E2`, watcher CI-green.
- `docs`: ESTE ARCHIVO — plan perf/legal/contenido + e2e.
- `memory`: HECHO — `[Portfolio-Dev]` append en `~/.config/opencode/memory.md`; seguridad diferida.
- `skills`: HECHO — roadmap aprobado; reglas aplicadas abajo.

Estado: APROBADO. Sin commits/push hasta verificación final. `HEAD` auditado: `8ee2996`.

## Orden de ejecución

1. CI gates — hecho.
2. Roadmap — hecho.
3. Memory — HECHO — append seguridad diferida a `~/.config/opencode/memory.md`.
4. Skills — HECHO — reglas de `vercel-react-best-practices`, `playwright-best-practices`, `accessibility`, `web-design-guidelines`, `context7-mcp` aplicadas como criterio.
5. Verificación 5/5 — HECHA — watcher pausado; sin pasos pendientes en este ciclo.

Regla: una respuesta por punto. Sin error → siguiente punto. Con error → parar y reportar.

## Performance

- `lighthouse-plan.txt:5` — métricas viejas de dev server; no usar como baseline.
- `docs/decisions/performance-optimizations.md:36` — post-opt estimado; sin corrida real.
- `lighthouserc.json:6` — una corrida desktop; subir runs y incluir mobile.
- `lighthouserc.json:14` — asserts `warn`; pasar a `error` tras baseline real.
- `.github/workflows/lighthouse.yml:24` — `npx lhci` sin fijar; fijar versión.
- `app/layout.tsx:2` — tres fuentes globales `Nunito/Geist_Mono/Inter`; recortar a dos.
- `app/page.tsx:4` — página server con shell client; revisar límite client.
- `app/components/SwiperContainer.tsx:15` — `dynamic()` sin fallback.
- `app/components/SwiperContainer.tsx:126` — seis slides hidratados al inicio.
- `app/sections/About.tsx:31` — `quality={95}` inválido en Next 16.
- `app/sections/Certificates.tsx:134` — `priority` deprecated en Next 16.
- `app/components/LetterGlitch.tsx:187` — `devicePixelRatio` sin tope.
- `app/components/SplitReveal.tsx:67` — 902 spans por `words.map`.
- `app/globals.css:189` — marquee/gradient infinito sin gate de reduced-motion.
- `app/components/NoiseOverlay.tsx:2` — overlay global siempre activo.
- `app/lib/projects.ts:224` — Tetris PNG 6.8MB vs WebP 1MB.
- `app/lib/projects.ts:33` — TyperReflex PNG 1.37MB vs WebP 0.12MB.
- `app/lib/projects.ts:14` — 25 imágenes sin uso, 3.45MB.
- `app/layout.tsx:24` — canonical `https://ignacio-ledesma.dev` depende de `SITE_URL`.
- `app/sitemap.ts:9` — `lastModified: new Date()` cambia en cada build.

Gate: Lighthouse CI verde antes de cerrar cada ítem perf. No aplicar cambios sin gate.

## Legal

- `app/layout.tsx:26` — sin links privacy/terms/cookie.
- `app/api/contact/route.ts:133` — nombre/email/mensaje a Resend; tercero.
- `app/components/performance/WebVitalsReporter.tsx:9` — beacon sin aviso ni consentimiento.
- `app/layout.tsx:24` — canonical debe coincidir con dominio desplegado.
- `next.config.ts:8` — SVGL `remotePatterns`; atribución no verificada.
- `app/components/SectionVenomBackdrop.tsx:10` — crédito solo en comentario.
- `public/certificados/Nacho Ledesma- obsidian-second-brain - 2026-09-22.pdf:1` — filename con PII; contenido no verificado.
- Vercel Hobby: uso personal/no comercial; contenido puede usarse para entrenamiento IA; opt-out solo en plan pago.
- Registro de dominio: datos WHOIS; Cloudflare Registrar redacta por defecto.

Gate: sin exponer datos reales de talentOS/Roleito en el portfolio; solo datos sintéticos.

## Contenido

- `app/lib/projects.ts:14` — 22 proyectos; faltan talentOS, roleito-22w22, BatchStudio, Blue-Velvet, APP-insumos, querylab, CraftUI.
- `app/lib/skills.ts:11` — 30 skills; sin AI/LLM ni Testing/QA.
- `app/lib/skills.ts:166` — DevOps sin Vercel/CI/Playwright/Linux.
- `app/lib/certificates.ts:7` — 5 certs; modelo sin emisor/fecha/URL.
- `app/sections/Experience.tsx:8` — 2 roles inline; sin fechas ni logros medibles.
- `app/sections/Hero.tsx:6` — sin rol AI/tooling.
- `app/sections/Contact.tsx:220` — sin disponibilidad.
- `app/components/Sidebar.tsx:13` — 7 IDs fijos.
- `app/components/layout/Layout.tsx:10` — `slideMapping` con índices fijos.
- `Skills.md:62` — ruta de edición obsoleta.
- `SKILLS/skills.md:103` — filtros documentados, no implementados.
- `SKILLS/projects.md:179` — mapa de 5 slides, real 7.
- `public/tateti-game/` — assets sin trackear; PDF con PII también sin trackear.

Fuentes GitHub candidatas: `talentOS`, `roleito-22w22`, `PracticaExamenesUniversitariosLinux`, `BatchStudio`, `Blue-Velvet`, `APP-insumos-blue-velvet`, `querylab`, `CraftUI`, `procedural-3d-engine`.

## E2E

- Usar `playwright-best-practices` y `accessibility`.
- `app/page.tsx:4` — cargar Hero, navegar por los 7 slides.
- `app/components/Sidebar.tsx:13` — activar cada `NavigationItem` por teclado.
- `app/sections/Projects.tsx:132` — modal: `role="dialog"`, foco, `Esc`, overlay.
- `app/sections/Contact.tsx:76` — validar nombre/email/mensaje y honeypot.
- `app/api/contact/route.ts:68` — mock de Resend; sin email real en tests.
- `app/components/LetterGlitch.tsx:247` — reduced-motion desactiva canvas/marquee.
- `app/globals.css:189` — sin animación infinita bajo `prefers-reduced-motion`.
- `app/layout.tsx:26` — presence de links legales y metadata canonical.
- Gate E2E: `npm test -- --ci --runInBand` + Lighthouse CI verdes.

## Skills tras aprobación

- `vercel-react-best-practices` — build, fonts, `next/image`, client boundaries.
- `playwright-best-practices` — E2E estable, selectores, CI.
- `accessibility` — dialog, landmark, skip link, contraste, reduced-motion.
- `web-design-guidelines` — UI existente sin rediseño.
- `context7-mcp` — docs vigentes de Next/Vercel antes de tocar APIs.

### Reglas aplicadas

- `vercel-react-best-practices` — `bundle-dynamic-imports` → `SwiperContainer.tsx:15` fallback + slide activo; `bundle-defer-third-party` → `WebVitalsReporter.tsx:6`; `client-passive-event-listeners` → `SwiperContainer.tsx:92`; `rendering-activity` → slides ocultos; `rendering-content-visibility` → `SplitReveal.tsx:67`; `server-hoist-static-io` → `layout.tsx:9`.
- `playwright-best-practices` — `core/locators.md` + `core/assertions-waiting.md` para modal/nav; `testing-patterns/accessibility.md` + `testing-patterns/forms-validation.md` para contacto; `advanced/network-advanced.md` para mock de Resend; `infrastructure-ci-cd/github-actions.md` para gates; `debugging/flaky-tests.md` si aparece inestabilidad.
- `accessibility` — WCAG 2.2 AA: skip link, `role="dialog"` + foco + `Esc`, `aria-current`, `prefers-reduced-motion`, contraste 4.5:1, target 24×24, `role="alert"` en errores.
- `web-design-guidelines` — sin rediseño; solo foco/contraste/estados existentes.
- `context7-mcp` — Next 16.2.9 servido para 16.2.3; `priority` deprecated, `quality={95}` → 75; Route Handlers con rate limit.

Sin cambios de código en este paso; reglas quedan como criterio de aceptación de perf/legal/e2e.

## Seguridad diferida

Ver `~/.config/opencode/memory.md` tras paso 3. No implementar en este ciclo: `next@16.2.3` con 9 advisories, rate-limit XFF/fallback, body-size, type guard, headers CSP, fugas de error, beacon sin consentimiento.

## Protocolo de continuación

- Cada punto termina con receipt corto.
- Sin error → crear automation de un disparo para el siguiente punto.
- Con error → parar, reportar `regressed`, no seguir.
- Al llegar 5/5 → pausar `aut_21d93b9fe0010BRhk7pfHpg2E2`.
