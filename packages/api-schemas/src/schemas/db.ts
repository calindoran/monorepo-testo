import { z } from 'zod';

export const dbStatusSchema = z.object({
  state: z.string(),
});
