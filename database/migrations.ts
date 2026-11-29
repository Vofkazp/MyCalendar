import {dbPromise} from "./database";

export async function initDatabase() {
  const db = await dbPromise;

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    
    CREATE TABLE IF NOT EXISTS rates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      rate TEXT NOT NULL,
      color TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rateId INTEGER NOT NULL,
      rateName TEXT NOT NULL,
      rateColor TEXT NOT NULL,
      ratePrice TEXT NOT NULL,
      date TEXT NOT NULL
    );
  `);
}