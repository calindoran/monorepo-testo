import { dbStatusSchema, type DbStatus } from 'api-schemas';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { env } from '../config/env.js';

let sqliteDb: DatabaseSync | null = null;

export type ApiDatabase = {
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

const getDbStatus = (): DbStatus => {
  return dbStatusSchema.parse({
    state: sqliteDb ? 'connected' : 'disconnected',
  });
};

export const initializeDatabase = async (): Promise<ApiDatabase> => {
  initializeSqlite();

  return {
    getDbStatus,
    getSqliteDb: () => sqliteDb,
  };
};
