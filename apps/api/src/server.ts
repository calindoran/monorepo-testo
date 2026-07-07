import { createApp } from './app.js';
import { env } from './config/env.js';
import { initializeDatabase } from './db/index.js';

export const startServer = async (): Promise<void> => {
  const database = await initializeDatabase();
  const app = createApp(database);

  app.listen(env.port, () => {
    console.log(`API server listening on http://localhost:${env.port} using ${env.dbDriver}`);
  });
};
