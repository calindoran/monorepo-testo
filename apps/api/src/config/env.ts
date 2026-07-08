import dotenv from 'dotenv';

dotenv.config();

export type AppEnv = {
  port: number;
  sqlitePath: string;
  clientOrigin: string;
};

export const env: AppEnv = {
  port: Number(process.env.PORT ?? 4000),
  sqlitePath: process.env.SQLITE_PATH ?? './data/dev.db',
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
};
