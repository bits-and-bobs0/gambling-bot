import BetterSqlite3 from "better-sqlite3";
import type { ITransactionRunner } from "../interfaces/ITransactionRunner";

/* Подключение к SQLite + создание таблиц. */
export class Database implements ITransactionRunner {
  private readonly connection: BetterSqlite3.Database;

  constructor(path: string) {
    this.connection = new BetterSqlite3(path);
    this.connection.pragma("journal_mode = WAL");
    this.connection.pragma("foreign_keys = ON");
    this.createTables();
  }

  /* Доступ к сырому подключению для репозиториев. */
  get raw(): BetterSqlite3.Database {
    return this.connection;
  }

  /* Выполняет функцию, переданную в action в транзакции: при ошибке всё откатывается. */
  run<T>(action: () => T): T {
    return this.connection.transaction(action)();
  }

  close(): void {
    this.connection.close();
  }

  private createTables(): void {
    this.connection.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id         INTEGER PRIMARY KEY,
        username   TEXT    NOT NULL,
        balance    INTEGER NOT NULL,
        created_at TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS game_history (
        id        INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id   INTEGER NOT NULL REFERENCES users(id),
        game_id   TEXT    NOT NULL,
        bet       INTEGER NOT NULL,
        payout    INTEGER NOT NULL,
        played_at TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);
  }
}
