import type { GameRegistry } from "../games/GameRegistry";
import type { WalletService } from "./WalletService";
import type { IGameHistoryRepository } from "../interfaces/IGameHistoryRepository";
import type { ITransactionRunner } from "../interfaces/ITransactionRunner";
import type { GameResult } from "../interfaces/IGame";
import { BotError } from "../errors/BotError";
import { MIN_BET } from "../config";

export interface PlayOutcome {
  result: GameResult;
  newBalance: number;
}

/* Оркестратор 1 партии в любую игру */
export class GameService {
  constructor(
    private readonly registry: GameRegistry,
    private readonly wallet: WalletService,
    private readonly history: IGameHistoryRepository,
    private readonly transactions: ITransactionRunner,
  ) {}

  play(userId: number, gameId: string, bet: number, choiceId: string): PlayOutcome {
    const game = this.registry.get(gameId);

    if (!Number.isInteger(bet) || bet < MIN_BET) {
      throw new BotError(`Минимальная ставка: ${MIN_BET}`);
    }
    if (!game.getChoices().some((c) => c.id === choiceId)) {
      throw new BotError("Такого варианта нет в этой игре");
    }

    /* Транзакция 1 партии, */
    return this.transactions.run(() => {
      let newBalance = this.wallet.withdraw(userId, bet); 
      const result = game.play(bet, choiceId); 

      if (result.payout > 0) {
        newBalance = this.wallet.deposit(userId, result.payout); 
      }

      this.history.add({ userId, gameId, bet, payout: result.payout });
      return { result, newBalance };
    });
  }
}
