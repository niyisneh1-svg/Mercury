# Mercury Frontend

Next.js 16 dashboard and checkout UI for the Mercury payment platform.

This repository was extracted from the [mercury](../mercury) monorepo. The backend lives in the sibling [mercury-backend](../mercury-backend) repository.

---

## Requirements

| Tool | Version |
|------|---------|
| Node.js | 20+ |
| pnpm | 10+ |

Install pnpm if you don't have it:

```bash
npm install -g pnpm
```

---

## Quick start

```bash
# 1. Install dependencies
pnpm install

# 2. Configure environment
cp .env.example .env.local
# Edit .env.local — at minimum set NEXT_PUBLIC_API_URL to your backend URL

# 3. Start the dev server (runs on port 3075)
npm run dev
```

Open [http://localhost:3075](http://localhost:3075).

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values.

The only variable required to run locally is:

```
NEXT_PUBLIC_API_URL=http://localhost:3001   # URL of mercury-backend
```

See `.env.example` for all available variables with descriptions.

---

## Available scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Dev server on port 3075 (Next.js with Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production build on port 3075 |
| `npm run lint` | ESLint |
| `npm run test` | Vitest unit tests |
| `npm run test:coverage` | Unit tests with coverage report |
| `npm run test:e2e` | Playwright end-to-end tests |
| `npm run test:e2e:smoke` | Smoke test suite |

---

## Project structure

```
src/
├── app/              # Next.js App Router pages and API routes
│   ├── [locale]/     # Localised pages (dashboard, auth, marketing)
│   ├── admin/        # Admin panel pages
│   ├── api/          # Server-side proxy routes (admin, payments, links)
│   ├── checkout/     # Hosted checkout flow
│   └── pay/          # Payment link / invoice pages
├── components/       # Shared UI components
├── features/         # Feature-scoped modules
├── hooks/            # Custom React hooks
├── lib/              # Utilities (api client, auth, formatters, …)
├── services/         # Data-layer services (CSV export, analytics, …)
├── styles/           # Global styles
└── types/            # TypeScript type definitions
```

---

## Connecting to the backend

The frontend's API routes in `src/app/api/` act as a server-side proxy between the browser and `mercury-backend`. Set `NEXT_PUBLIC_API_URL` to your backend's base URL. The admin proxy routes additionally require `ADMIN_SECRET` and/or `ADMIN_API_KEY` to authenticate with protected backend endpoints.

---

## i18n

Supported locales: `en`, `es`, `fr`, `pt`, `ar`, `sw`. Translation files live in `messages/`. See `I18N_README.md` for the full guide.

---

## Docker

```bash
# Development container
docker build -f Dockerfile.dev -t mercury-frontend:dev .
docker run -p 3075:3075 --env-file .env.local mercury-frontend:dev

# Production (distroless)
docker build -f Dockerfile.distroless -t mercury-frontend:prod .
```
