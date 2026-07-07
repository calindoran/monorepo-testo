import { dbStatusSchema, type DbDriver, type DbStatus } from 'api-schemas';
import { mkdirSync } from 'node:fs';
import mongoose from 'mongoose';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { env } from '../config/env.js';

let sqliteDb: DatabaseSync | null = null;

export type ApiDatabase = {
  driver: DbDriver;
  getDbStatus: () => DbStatus;
  getSqliteDb: () => DatabaseSync | null;
};

const initializeSqlite = (): void => {
  mkdirSync(dirname(env.sqlitePath), { recursive: true });
  sqliteDb = new DatabaseSync(env.sqlitePath);
  sqliteDb.exec('PRAGMA journal_mode = WAL;');
  sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS health_checks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      checked_at TEXT NOT NULL
    );
  `);
  sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS counts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      value INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
};

const initializeMongo = async (): Promise<void> => {
  if (!env.mongoUri) {
    throw new Error('Missing MONGODB_URI. Add it to your .env file when DB_DRIVER=mongo.');
  }

  await mongoose.connect(env.mongoUri);
};

const getDbStatus = (): DbStatus => {
  if (env.dbDriver === 'mongo') {
    return dbStatusSchema.parse({
      driver: 'mongo',
      state: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    });
  }

  return dbStatusSchema.parse({
    driver: 'sqlite',
    state: sqliteDb ? 'connected' : 'disconnected',
  });
};

export const initializeDatabase = async (): Promise<ApiDatabase> => {
  if (env.dbDriver === 'mongo') {
    await initializeMongo();
  } else {
    initializeSqlite();
  }

  return {
    driver: env.dbDriver,
    getDbStatus,
    getSqliteDb: () => sqliteDb,
  };
};
