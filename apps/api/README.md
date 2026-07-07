# API app

Express API service for the MERN monorepo.

## Setup

1. Copy `.env.example` to `.env`
2. For local development, keep `DB_DRIVER=sqlite` (default)
3. Optional: switch to Mongo by setting `DB_DRIVER=mongo` and configuring `MONGODB_URI`

## Database modes

- Default local mode: SQLite via Node's built-in `node:sqlite` module
- Optional mode: MongoDB via Mongoose

Environment variables:

- `DB_DRIVER=sqlite|mongo`
- `SQLITE_PATH=./data/dev.db` (used when `DB_DRIVER=sqlite`)
- `MONGODB_URI=...` (required when `DB_DRIVER=mongo`)

## Commands

```bash
vp run --filter ./apps/api dev
vp run --filter ./apps/api build
vp run --filter ./apps/api start
```

## TypeScript ESM import note

This package uses TypeScript with NodeNext ESM output.

- Source files are `.ts`
- Local import specifiers intentionally use `.js` (for example `import { startServer } from './server.js'`)

This is expected and required so compiled files in `dist` run correctly in Node ESM.

## Endpoint

- `GET /api/health`
- `POST /api/count` with JSON body `{ "value": 3 }` to persist a count value
- `GET /api/docs` Swagger UI for interactive API docs
