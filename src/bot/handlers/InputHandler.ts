import type { Bot } from "grammy";
import type { IHandler } from "../../interfaces/IHandler";
import type { IStateStore } from "../../interfaces/IStateStore";
import type { UserResolver } from "../UserResolver";
import type { KeyboardFactory } from "../KeyboardFactory";
import type { MessageFormatter } from "../MessageFormatter";
import type { DepositHandler } from "./DepositHandler";
import type { GameHandler } from "./GameHandler";

/**
 * Единственный обработчик обычных текстовых сообщений.
 * Смотрит, чего бот ждал от пользователя (состояние), и передаёт нужному хендлеру.
 * Должен регистрироваться ПОСЛЕДНИМ, чтобы команды (/start) обрабатывались раньше.
 */
export class InputHandler implements IHandler {
  constructor(
    private readonly resolver: UserResolver,
    private readonly states: IStateStore,
    private readonly deposit: DepositHandler,
    private readonly game: GameHandler,
    private readonly keyboards: KeyboardFactory,
    private readonly formatter: MessageFormatter,
  ) {}

  register(bot: Bot): void {
    bot.on("message:text", async (ctx) => {
      const user = this.resolver.resolve(ctx);
      const state = this.states.get(user.id);

      switch (state.kind) {
        case "waiting_deposit":
          return this.deposit.handleText(ctx);
        case "waiting_bet":
          return this.game.handleBetText(ctx, state.gameId);
        default:
          await ctx.reply(this.formatter.idleHint(), {
            reply_markup: this.keyboards.mainMenu(),
          });
      }
    });
  }
}
