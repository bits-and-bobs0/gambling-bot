import { BaseGame } from "./BaseGame";
import type { GameChoice, GameResult } from "../interfaces/IGame";

/* 10 коробок, приз в одной. */
export class BoxesGame extends BaseGame {
  readonly id = "boxes";
  readonly title = "📦 10 коробок";
  readonly description = "Приз спрятан в одной из 10 коробок. Выигрыш x9";
  protected readonly multiplier = 9;

  private static readonly BOX_COUNT = 10;

  getChoices(): GameChoice[] {
    const choices: GameChoice[] = [];
    for (let i = 1; i <= BoxesGame.BOX_COUNT; i++) {
      choices.push({ id: String(i), label: `📦 ${i}` });
    }
    return choices;
  }

  play(bet: number, choiceId: string): GameResult {
    const prizeBox = this.random.nextInt(1, BoxesGame.BOX_COUNT);
    const text = `Приз был в коробке №${prizeBox}`;

    return String(prizeBox) === choiceId ? this.win(bet, text, this.multiplier) : this.lose(text);
  }
}
