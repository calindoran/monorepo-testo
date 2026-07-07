import { dbDriverSchema, type DbDriver } from 'api-schemas';
import dotenv from 'dotenv';

dotenv.config();

const parsedDriver = dbDriverSchema.parse((process.env.DB_DRIVER ?? 'sqlite').toLowerCase());

export type AppEnv = {
  port: number;
  dbDriver: DbDriver;
  sqlitePath: string;
  mongoUri?: string;
  clientOrigin: string;
};

export const env: AppEnv = {
  port: Number(process.env.PORT ?? 4000),
  dbDriver: parsedDriver,
  sqlitePath: process.env.SQLITE_PATH ?? './data/dev.db',
  mongoUri: process.env.MONGODB_URI,
  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
};
