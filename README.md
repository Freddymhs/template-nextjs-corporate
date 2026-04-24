# template-nextjs-corporate

Next.js 16 + TypeScript + React 19 + Tailwind 4. Sitio web corporativo SSG/híbrido listo para producción.

Páginas: Home · Nosotros · Servicios · Precios · Contacto · 404 custom.

---

## Stack

| Tecnología          | Versión          | Rol                         |
| ------------------- | ---------------- | --------------------------- |
| Next.js             | 16.2 (Turbopack) | Framework — SSG por defecto |
| React               | 19               | UI                          |
| TypeScript          | 5 (strict)       | Tipado completo             |
| Tailwind CSS        | 4                | Estilos                     |
| Vitest              | 4                | Unit tests                  |
| Playwright          | 1                | E2E tests                   |
| Husky + lint-staged | 9 / 16           | Pre-commit hooks            |
| Prettier            | 3                | Formateo                    |

---

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

Abre `http://localhost:3000`

---

## Scripts

| Comando                | Descripción                 |
| ---------------------- | --------------------------- |
| `npm run dev`          | Servidor de desarrollo      |
| `npm run build`        | Build de producción         |
| `npm run start`        | Servidor de producción      |
| `npm run lint`         | ESLint                      |
| `npm run type-check`   | TypeScript sin compilar     |
| `npm run format`       | Prettier write              |
| `npm run format:check` | Prettier check              |
| `npm run test:run`     | Vitest unit tests (CI)      |
| `npm run test:e2e`     | Playwright e2e tests        |
| `npm run clean`        | Limpia node_modules y .next |

---

## Estructura

```
template-nextjs-corporate/
├── app/                      # App Router
│   ├── layout.tsx            # Root layout (Navbar + Footer)
│   ├── page.tsx              # Home — Hero + Stats + Services + CTA
│   ├── nosotros/page.tsx     # About
│   ├── servicios/page.tsx    # Services grid
│   ├── precios/page.tsx      # Pricing + FAQ
│   ├── contacto/page.tsx     # Contact form
│   ├── error.tsx             # Error boundary
│   └── not-found.tsx         # Custom 404
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── ui/                   # Button, SectionTitle (shared primitives)
│   ├── home/                 # Hero, StatsBar, ServicesPreview, CTABanner
│   ├── servicios/            # ServiceCard
│   ├── precios/              # PricingCard
│   └── contacto/             # ContactForm ("use client")
├── constants/                # Single source of truth
│   ├── site.ts               # Nombre, nav, footer, stats, social, contacto
│   ├── services.ts           # Array de servicios
│   └── pricing.ts            # Planes de precios
├── lib/
│   └── metadata.ts           # createMetadata() — SEO centralizado
├── e2e/                      # Playwright tests
└── .github/workflows/ci.yml  # lint → type-check → build → unit → e2e
```

---

## Páginas (todas SSG)

Todas las páginas son React Server Components sin `dynamic` ni `revalidate` — se pre-renderizan en build como HTML estático.

| Ruta         | Tipo         | Contenido                              |
| ------------ | ------------ | -------------------------------------- |
| `/`          | SSG          | Hero + stats + servicios preview + CTA |
| `/nosotros`  | SSG          | Historia, valores, equipo              |
| `/servicios` | SSG          | Grid completo de servicios + proceso   |
| `/precios`   | SSG          | 3 planes + FAQ                         |
| `/contacto`  | SSG + Client | Info + formulario de contacto          |

---

## CI/CD

GitHub Actions en `.github/workflows/ci.yml`:

```
install → lint → type-check → build → unit tests → e2e tests
```

---

## Cómo personalizar

1. Cambiá los datos en `constants/site.ts` (nombre, email, social)
2. Editá los servicios en `constants/services.ts`
3. Ajustá los planes en `constants/pricing.ts`
4. Los colores y tipografía van en `app/globals.css` (Tailwind 4 CSS vars)

---

## Tests

```bash
# Unit tests (constants, metadata helper)
npm run test:run

# E2E (requiere servidor corriendo o lo levanta automáticamente)
npm run test:e2e
```

19 unit tests · 7 e2e tests · 0 warnings
