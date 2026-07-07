import { healthResponseSchema } from 'api-schemas';
import { Router } from 'express';
import type { ApiDatabase } from '../db/index.js';

export const createHealthRouter = (database: ApiDatabase): Router => {
  const router = Router();

  router.get('/health', (_req, res) => {
    const db = database.getDbStatus();
    const sqliteDb = database.getSqliteDb();

    if (db.driver === 'sqlite' && sqliteDb) {
      const statement = sqliteDb.prepare('INSERT INTO health_checks (checked_at) VALUES (?)');
      statement.run(new Date().toISOString());
    }

    const payload = healthResponseSchema.parse({
      ok: true,
      service: 'api',
      timestamp: new Date().toISOString(),
      db,
    });

    res.json(payload);
  });

  return router;
};
