import { BaseGame } from "./BaseGame";
import type { GameChoice, GameResult } from "../interfaces/IGame";

/* Орёл и решка.*/
export class CoinFlipGame extends BaseGame {
  readonly id = "coin";
  readonly title = "🪙 Орёл и решка";
  readonly description = "Угадайте сторону монеты. Выигрыш x1.9";
  protected readonly multiplier = 1.9;

  getChoices(): GameChoice[] {
    return [
      { id: "heads", label: "🦅 Орёл" },
      { id: "tails", label: "🪙 Решка" },
    ];
  }

  play(bet: number, choiceId: string): GameResult {
    const outcome = this.random.nextInt(0, 1) === 0 ? "heads" : "tails";
    const outcomeText = outcome === "heads" ? "Выпал орёл!" : "Выпала решка!";

    return outcome === choiceId ? this.win(bet, outcomeText, this.multiplier) : this.lose(outcomeText);
  }
}
