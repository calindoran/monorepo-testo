import type { z } from 'zod';
import type { dbDriverSchema, dbStatusSchema } from '../schemas/db.js';
import type { healthResponseSchema } from '../schemas/health.js';
import type { saveCountRequestSchema, saveCountResponseSchema } from '../schemas/count.js';
import type { errorResponseSchema } from '../schemas/error.js';

export type DbDriver = z.infer<typeof dbDriverSchema>;
export type DbStatus = z.infer<typeof dbStatusSchema>;
export type HealthResponse = z.infer<typeof healthResponseSchema>;
export type SaveCountRequest = z.infer<typeof saveCountRequestSchema>;
export type SaveCountResponse = z.infer<typeof saveCountResponseSchema>;
export type ErrorResponse = z.infer<typeof errorResponseSchema>;
