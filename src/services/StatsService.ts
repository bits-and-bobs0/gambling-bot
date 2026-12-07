import type { IGameHistoryRepository } from "../interfaces/IGameHistoryRepository";
import type { UserStats } from "../models/GameStats";

export class StatsService {
  constructor(private readonly history: IGameHistoryRepository) {}

  getStats(userId: number): UserStats {
    return this.history.getStats(userId);
  }
}
