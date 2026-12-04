import type { Database } from "./Database";
import type { IGameHistoryRepository } from "../interfaces/IGameHistoryRepository";
import type { GameRecord, UserStats } from "../models/GameStats";

/* Реализация IGameHistoryRepository на SQLite. */
export class SqliteGameHistoryRepository implements IGameHistoryRepository {
  constructor(private readonly db: Database) {}

  add(record: GameRecord): void {
    this.db.raw
      .prepare(
        `INSERT INTO game_history (user_id, game_id, bet, payout)
         VALUES (@userId, @gameId, @bet, @payout)`,
      )
      .run(record);
  }

  getStats(userId: number): UserStats {
    return this.db.raw
      .prepare(
        `SELECT
           COUNT(*)                                         AS gamesPlayed,
           COALESCE(SUM(CASE WHEN payout > 0 THEN 1 ELSE 0 END), 0) AS wins,
           COALESCE(SUM(bet), 0)                            AS totalBet,
           COALESCE(SUM(payout), 0)                         AS totalPayout
         FROM game_history
         WHERE user_id = ?`,
      )
      .get(userId) as UserStats;
  }
}
