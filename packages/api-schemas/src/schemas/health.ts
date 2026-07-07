import { z } from 'zod';
import { dbStatusSchema } from './db.js';

export const healthResponseSchema = z.object({
  ok: z.literal(true),
  service: z.string(),
  timestamp: z.string().datetime(),
  db: dbStatusSchema,
});
