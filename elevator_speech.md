# template-nextjs-corporate — Elevator Pitch

```
Concepts: ✅ Structure (domain-per-folder + SSOT constants layer)
          ✅ Quality (26 tests: 19 unit + 7 E2E, 0 warnings, strict TS)
          ✅ Delivery (GitHub Actions: lint → type-check → build → unit → e2e)
          ✅ Data Flow (createMetadata() factory, SSG-by-default, hybrid rendering)
Difficulty: "Every page needs correct SEO metadata or it simply doesn't exist for search engines →
             createMetadata() typed factory centralizes title, og:image, canonical, Twitter card
             — enforced by TypeScript, verified by unit tests, consistent across all pages"
Pitch focus: "Not a boilerplate that demo well and breaks in prod. A tested, gated, deploy-ready template."
```

---

## ENGLISH

**Context:**
Every mid-sized company needs a corporate web presence — but most teams waste the first sprint bootstrapping tooling instead of building product. `template-nextjs-corporate` is a production-ready starting point for agencies, freelancers, and dev teams who need to ship a credible corporate site on Next.js 16 without the setup tax. It ships with Home, About, Services, Pricing, Contact, and a custom 404 — all pre-rendered as static HTML.

**The Decision:**
Full Static Site Generation (SSG) by default, with a single opt-in `"use client"` boundary (the contact form). The trade-off: zero server runtime costs and maximum CDN cacheability, at the cost of no per-request dynamic data. For a corporate marketing site, that's the right call — pages don't change per user; they change when the business updates content.

**One Real Challenge:**
A corporate site lives or dies on SEO. Every page needs a unique title, Open Graph image, Twitter card, canonical URL, and locale — and a missing or wrong field silently kills discoverability. Rather than scattering metadata across pages and hoping for consistency, the template introduces `createMetadata()`: a typed factory in `lib/metadata.ts` that enforces the full metadata contract at compile time and is verified by six dedicated unit tests. Change the site name in one constant — every page title, OG tag, and canonical updates correctly.

**Why It's Production-Ready:**

- **26 automated tests with zero warnings** — 19 unit tests covering constants contracts and the SEO factory, 7 Playwright E2E tests covering every route end-to-end.
- **Gated pipeline** — GitHub Actions runs lint → type-check → build → unit → E2E in sequence; a broken E2E cannot reach main.
- **Single source of truth** — all customizable data lives in `constants/site.ts`, `services.ts`, and `pricing.ts`. Adapting the template to a real client means editing three files, not hunting through JSX.

**The Insight:**
A template is only as good as its constraints. This one enforces quality at every boundary — TypeScript strict mode prevents runtime type surprises, Husky blocks bad commits locally, and the CI pipeline blocks bad merges remotely. By the time code reaches production, it has passed five independent gates.

---

## ESPAÑOL

**Contexto:**
Toda empresa necesita presencia web corporativa — pero la mayoría de los equipos gasta el primer sprint configurando herramientas en lugar de construir producto. `template-nextjs-corporate` es un punto de partida listo para producción para agencias, freelancers y equipos que necesitan publicar un sitio corporativo sobre Next.js 16 sin el costo de configuración inicial. Incluye Home, Nosotros, Servicios, Precios, Contacto y un 404 personalizado — todo pre-renderizado como HTML estático.

**La Decisión:**
Static Site Generation (SSG) por defecto, con un único boundary `"use client"` (el formulario de contacto). El trade-off: cero costos de runtime en servidor y máximo aprovechamiento de CDN, a cambio de no tener datos dinámicos por request. Para un sitio corporativo de marketing es la decisión correcta — las páginas no cambian por usuario, cambian cuando el negocio actualiza contenido.

**Un Desafío Real:**
Un sitio corporativo vive o muere por el SEO. Cada página necesita título único, Open Graph image, Twitter card, URL canónica y locale — un campo ausente o incorrecto silenciosamente destruye la visibilidad en buscadores. En lugar de dispersar metadata por las páginas y esperar consistencia, el template introduce `createMetadata()`: una factory tipada en `lib/metadata.ts` que impone el contrato completo de metadata en tiempo de compilación y está verificada por seis unit tests dedicados. Cambiás el nombre del sitio en una constante y cada título, OG tag y canónica se actualizan correctamente en todo el sitio.

**Por Qué Está Listo para Producción:**

- **26 tests automatizados con cero warnings** — 19 unit tests que cubren contratos de constantes y la SEO factory, 7 tests E2E con Playwright que cubren cada ruta de extremo a extremo.
- **Pipeline con gates** — GitHub Actions ejecuta lint → type-check → build → unit → E2E en secuencia; un E2E roto no puede llegar a main.
- **Single source of truth** — todos los datos personalizables viven en `constants/site.ts`, `services.ts` y `pricing.ts`. Adaptar el template a un cliente real significa editar tres archivos, no buscar dentro del JSX.

**La Conclusión:**
Un template vale lo que valen sus restricciones. Este impone calidad en cada boundary — TypeScript strict evita sorpresas de tipos en runtime, Husky bloquea commits incorrectos localmente, y el pipeline de CI bloquea merges incorrectos remotamente. Cuando el código llega a producción, ya pasó cinco gates independientes.
