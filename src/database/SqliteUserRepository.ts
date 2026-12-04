import type { Database } from "./Database";
import type { IUserRepository } from "../interfaces/IUserRepository";
import { User } from "../models/User";

/* Как строка выглядит в таблице users. */
interface UserRow {
  id: number;
  username: string;
  balance: number;
}

/* Реализация IUserRepository на SQLite.*/
export class SqliteUserRepository implements IUserRepository {
  constructor(private readonly db: Database) {}

  findById(id: number): User | undefined {
    const row = this.db.raw
      .prepare("SELECT id, username, balance FROM users WHERE id = ?")
      .get(id) as UserRow | undefined;

    return row ? new User(row.id, row.username, row.balance) : undefined;
  }

  save(user: User): void {
    this.db.raw
      .prepare(
        `INSERT INTO users (id, username, balance)
         VALUES (@id, @username, @balance)
         ON CONFLICT(id) DO UPDATE SET
           username = excluded.username,
           balance  = excluded.balance`,
      )
      .run({ id: user.id, username: user.username, balance: user.balance });
  }
}
