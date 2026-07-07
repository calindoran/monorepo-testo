# monorepo-testo

MERN-style monorepo test project with:

- `apps/web`: Vite + TypeScript frontend
- `apps/api`: Express API, SQLite-first for local development
- `packages/api-client`: shared API client consumed by `apps/web`
- `packages/api-schemas`: shared Zod schemas/types for API contracts

## Quickstart

1. Install dependencies:

```bash
npm install
```

2. Configure API env:

```bash
cp apps/api/.env.example apps/api/.env
```

3. Use SQLite mode in `apps/api/.env` (default):

```env
DB_DRIVER=sqlite
SQLITE_PATH=./data/dev.db
PORT=4000
CLIENT_ORIGIN=http://localhost:5173
```

4. Start web + API from repo root:

```bash
npm run dev
```

5. Open:

- Web: http://localhost:5173
- Swagger UI: http://localhost:4000/api/docs/

## What Works

- Counter in `apps/web` calls `packages/api-client`
- API persists count to SQLite via `POST /api/count`
- API docs available through Swagger UI
- Request/response contracts are validated with shared Zod schemas from `packages/api-schemas`

## Key Endpoints

- `GET /api/health`
- `POST /api/count` with body `{ "value": 3 }`
- `GET /api/docs/`

## Verify Quickly

Run in a second terminal while `npm run dev` is active:

```bash
curl http://localhost:4000/api/health
curl -X POST http://localhost:4000/api/count -H 'Content-Type: application/json' -d '{"value": 3}'
```

Expected:

- `/api/health` returns `{ ok: true, ... db: { driver: "sqlite", state: "connected" } }`
- `/api/count` returns a created record like `{ id, value, createdAt }`

## Useful Commands

```bash
npm run dev     # vp run -r --parallel dev
npm run build   # vp run -r build
vp run --filter ./apps/api dev
vp run --filter ./apps/api build
vp run --filter ./apps/api start
vp run --filter ./apps/web build
```

## Optional Mongo Mode

If needed, switch API to Mongo in `apps/api/.env`:

```env
DB_DRIVER=mongo
MONGODB_URI=mongodb://127.0.0.1:27017/monorepo-testo
```

Note: `POST /api/count` is currently implemented for SQLite mode in this test project.
