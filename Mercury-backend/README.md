# Mercury Backend

Express + Prisma API server for the Mercury payment platform.

This repository was extracted from the [mercury](../mercury) monorepo. The frontend lives in the sibling [mercury-frontend](../mercury-frontend) repository.

---

## Requirements

| Tool | Version |
|------|---------|
| Node.js | 20+ |
| npm | 9+ |
| PostgreSQL | 14+ |
| Redis | 6+ |

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env — set DATABASE_URL, JWT_SECRET, ADMIN_JWT_SECRET at minimum

# 3. Run database migrations
npx prisma migrate dev

# 4. (Optional) Seed the database
npx prisma db seed

# 5. Start the dev server (runs on port 3001 by default)
npm run dev
```

---

## Environment variables

Copy `.env.example` to `.env` and fill in the values. Required variables:

```
DATABASE_URL=postgresql://user:password@localhost:5432/mercury
JWT_SECRET=your-secret
ADMIN_JWT_SECRET=your-admin-secret   # required — server refuses to start without it
```

See `.env.example` for all variables with descriptions, including Stellar, Redis, rate-limiting, and KMS configuration.

---

## Available scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Dev server with ts-node (port set by `PORT` env, default 3001) |
| `npm run build` | TypeScript compile to `dist/` |
| `npm run start` | Run compiled production build |
| `npm run lint` | ESLint |
| `npm test` | Jest unit tests |
| `npm run test:integration` | Integration test suite |
| `npm run validate:openapi` | Validate OpenAPI spec |

---

## Project structure

```
src/
├── app.ts              # Express app setup (routes, middleware)
├── index.ts            # Server entry point
├── config/             # Environment config and feature flags
├── controllers/        # Route handlers
├── routes/             # Express router definitions
├── services/           # Business logic
├── middleware/         # Auth, rate limiting, validation middleware
├── workers/            # Background job workers (payment monitor, webhooks)
├── schemas/            # Zod validation schemas
├── validators/         # Request validators
├── helpers/            # Shared utility helpers
├── email/              # Email templates and delivery
├── sms/                # SMS delivery
└── types/              # TypeScript type definitions
prisma/
├── schema.prisma       # Prisma schema
├── migrations/         # Database migration history
└── seed.ts             # Seed script
```

---

## Database

```bash
# Apply pending migrations
npx prisma migrate dev

# Open Prisma Studio (GUI)
npx prisma studio

# Reset database (dev only)
npx prisma migrate reset
```

---

## API documentation

Swagger UI is available at `/api-docs` when the server is running. You can also export the spec:

```bash
npm run validate:openapi
```

Postman collection and environment are in `docs/`.

---

## Docker

```bash
# Development container
docker build -f Dockerfile.dev -t mercury-backend:dev .
docker run -p 3001:3001 --env-file .env mercury-backend:dev

# Production
docker build -t mercury-backend:prod .
docker run -p 3001:3001 --env-file .env mercury-backend:prod
```

Or use the included `docker-compose.yml` to bring up Postgres and Redis alongside the server:

```bash
docker compose up
```
