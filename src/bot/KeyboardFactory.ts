import { InlineKeyboard } from "grammy";
import type { IGame } from "../interfaces/IGame";
import { Callbacks } from "./callbacks";

/* Фабрика кнопок для общения с ботом */
export class KeyboardFactory {
  mainMenu(): InlineKeyboard {
    return new InlineKeyboard()
      .text("💰 Баланс", Callbacks.BALANCE)
      .text("➕ Пополнить", Callbacks.DEPOSIT)
      .row()
      .text("🎮 Играть", Callbacks.PLAY)
      .text("📊 Статистика", Callbacks.STATS);
  }

  backToMenu(): InlineKeyboard {
    return new InlineKeyboard().text("⬅️ В меню", Callbacks.MAIN);
  }

  games(games: IGame[]): InlineKeyboard {
    const kb = new InlineKeyboard();
    for (const game of games) {
      kb.text(game.title, Callbacks.selectGame(game.id)).row();
    }
    return kb.text("⬅️ В меню", Callbacks.MAIN);
  }

  choices(game: IGame, bet: number): InlineKeyboard {
    const kb = new InlineKeyboard();
    game.getChoices().forEach((choice, index) => {
      kb.text(choice.label, Callbacks.play(game.id, bet, choice.id));
      if ((index + 1) % 5 === 0) kb.row();
    });
    return kb.row().text("⬅️ В меню", Callbacks.MAIN);
  }

  afterGame(gameId: string, bet: number): InlineKeyboard {
    return new InlineKeyboard()
      .text(`🔁 Ещё раз (ставка ${bet})`, Callbacks.again(gameId, bet))
      .row()
      .text("🎮 Другие игры", Callbacks.PLAY)
      .text("⬅️ В меню", Callbacks.MAIN);
  }
}
