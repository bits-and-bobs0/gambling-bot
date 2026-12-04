import type { IGame } from "../interfaces/IGame";
import { BotError } from "../errors/BotError";

/* Реестр игр. */
export class GameRegistry {
  private readonly games = new Map<string, IGame>();

  constructor(games: IGame[]) {
    for (const game of games) {
      this.games.set(game.id, game);
    }
  }

  get(id: string): IGame {
    const game = this.games.get(id);
    if (!game) {
      throw new BotError("Такой игры не существует");
    }
    return game;
  }

  getAll(): IGame[] {
    return [...this.games.values()];
  }
}
