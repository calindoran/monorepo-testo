import cors from 'cors';
import express, { type Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js';
import { createOpenApiSpec } from './docs/openapi.js';
import type { ApiDatabase } from './db/index.js';
import { createCountRouter } from './routes/count.js';
import { createHealthRouter } from './routes/health.js';

export const createApp = (database: ApiDatabase): Express => {
  const app = express();

  app.use(cors({ origin: env.clientOrigin }));
  app.use(express.json());
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(createOpenApiSpec(env.port)));

  app.use('/api', createHealthRouter(database));
  app.use('/api', createCountRouter(database));

  return app;
};
