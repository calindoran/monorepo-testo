import {
  errorResponseSchema,
  saveCountRequestSchema,
  saveCountResponseSchema,
  type SaveCountResponse,
} from 'api-schemas';
import { Router } from 'express';
import type { ApiDatabase } from '../db/index.js';

export const createCountRouter = (database: ApiDatabase): Router => {
  const router = Router();

  router.post('/count', (req, res) => {
    const requestParsed = saveCountRequestSchema.safeParse(req.body);

    if (!requestParsed.success) {
      const payload = errorResponseSchema.parse({
        error: 'Invalid count value. Expected an integer in request body as { value }.',
      });

      res.status(400).json(payload);
      return;
    }

    if (database.driver === 'mongo') {
      const payload = errorResponseSchema.parse({
        error: 'Count storage is currently implemented for sqlite mode in this local test project.',
      });

      res.status(501).json(payload);
      return;
    }

    const sqliteDb = database.getSqliteDb();

    if (!sqliteDb) {
      const payload = errorResponseSchema.parse({ error: 'SQLite is not initialized.' });
      res.status(500).json(payload);
      return;
    }

    const { value } = requestParsed.data;
    const createdAt = new Date().toISOString();
    const result = sqliteDb
      .prepare('INSERT INTO counts (value, created_at) VALUES (?, ?) RETURNING id, value, created_at')
      .get(value, createdAt) as { id: number; value: number; created_at: string };

    const payload: SaveCountResponse = saveCountResponseSchema.parse({
      id: result.id,
      value: result.value,
      createdAt: result.created_at,
    });

    res.status(201).json(payload);
  });

  return router;
};
