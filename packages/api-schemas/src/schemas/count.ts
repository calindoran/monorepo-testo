import { z } from 'zod';

export const saveCountRequestSchema = z.object({
  value: z.number().int(),
});

export const saveCountResponseSchema = z.object({
  id: z.number().int().nonnegative(),
  value: z.number().int(),
  createdAt: z.string().datetime(),
});
