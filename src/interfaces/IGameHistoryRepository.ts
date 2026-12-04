import type { GameRecord, UserStats } from "../models/GameStats";

/* Контракт хранилища истории игр. */
export interface IGameHistoryRepository {
  add(record: GameRecord): void;
  getStats(userId: number): UserStats;
}
