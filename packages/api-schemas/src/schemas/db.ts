import { z } from 'zod';

export const dbDriverSchema = z.enum(['sqlite', 'mongo']);

export const dbStatusSchema = z.object({
  driver: dbDriverSchema,
  state: z.string(),
});
