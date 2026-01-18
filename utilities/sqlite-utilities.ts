import * as SQLite from "expo-sqlite";
import { createMinesweeperBoard } from "./create-board-values";

const dbName = "demineur-state-game";

export type BoardType = ReturnType<typeof createMinesweeperBoard>;
type SqliteData = {
  id: number;
  value: string;
};

class SqliteUtilities {
  private db: SQLite.SQLiteDatabase | null = null;

  private async initialize() {
    if (!this.db) this.db = await SQLite.openDatabaseAsync(dbName);
    return this.db;
  }

  public async initTables() {
    const db = await this.initialize();
    await db.runAsync(
      `CREATE TABLE IF NOT EXISTS game_state (id INTEGER PRIMARY KEY NOT NULL, value TEXT NOT NULL);`,
    );
    const value = await db.getFirstAsync<SqliteData>(
      "SELECT * FROM game_state;",
    );
    if (!value)
      await db.runAsync(`INSERT INTO game_state (id, value) VALUES (1, '');`);
  }

  public async saveGameState(gameState: BoardType) {
    const db = await this.initialize();
    const gameStateString = JSON.stringify(gameState);
    const value = await db.runAsync(
      `UPDATE game_state SET value = ? WHERE id = 1`,
      gameStateString,
    );
    return value;
  }

  public async loadGameState() {
    const db = await this.initialize();
    const value = await db.getFirstAsync<SqliteData>(
      "SELECT * FROM game_state;",
    );
    const gameStateString = value?.value || `null`;
    return JSON.parse(gameStateString) as BoardType;
  }

  public async reset() {
    const db = await this.initialize();
    const value = await db.runAsync(
      `UPDATE game_state SET value = ? WHERE id = 1`,
      "null",
    );
    return value;
  }
}

export const sqliteUtilities = new SqliteUtilities();
