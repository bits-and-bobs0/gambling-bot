import type { GameChoice, GameResult, IGame } from "../interfaces/IGame";
import type { IRandomGenerator } from "../interfaces/IRandomGenerator";

/* Абстрактный базовый класс для игр. */
export abstract class BaseGame implements IGame {
  abstract readonly id: string;
  abstract readonly title: string;
  abstract readonly description: string;

  /* Во сколько раз выплата больше ставки при выигрыше. */
  protected abstract readonly multiplier: number;

  constructor(protected readonly random: IRandomGenerator) {}

  abstract getChoices(): GameChoice[];
  abstract play(bet: number, choiceId: string): GameResult;

  protected win(bet: number, description: string): GameResult {
    return { won: true, payout: Math.floor(bet * this.multiplier), description };
  }

  protected lose(description: string): GameResult {
    return { won: false, payout: 0, description };
  }
}
