import type { Bot, Context } from "grammy";
import type { IHandler } from "../../interfaces/IHandler";
import type { IStateStore } from "../../interfaces/IStateStore";
import type { WalletService } from "../../services/WalletService";
import type { UserResolver } from "../UserResolver";
import type { KeyboardFactory } from "../KeyboardFactory";
import type { MessageFormatter } from "../MessageFormatter";
import { Callbacks } from "../callbacks";
import { parseAmount } from "../../utils/parseAmount";
import { MAX_DEPOSIT } from "../../config";

/* Пополнение баланса */
export class DepositHandler implements IHandler {
  constructor(
    private readonly resolver: UserResolver,
    private readonly wallet: WalletService,
    private readonly states: IStateStore,
    private readonly keyboards: KeyboardFactory,
    private readonly formatter: MessageFormatter,
  ) {}

  register(bot: Bot): void {
    bot.callbackQuery(Callbacks.DEPOSIT, async (ctx) => {
      const user = this.resolver.resolve(ctx);
      this.states.set(user.id, { kind: "waiting_deposit" });
      await ctx.reply(this.formatter.depositPrompt(), {
        reply_markup: this.keyboards.backToMenu(),
      });
    });
  }

  /* Вызывается из InputHandler, когда пришёл текст, а мы ждали сумму пополнения. */
  async handleText(ctx: Context): Promise<void> {
    const user = this.resolver.resolve(ctx);

    const amount = parseAmount(ctx.message?.text ?? "", 1, MAX_DEPOSIT);

    const balance = this.wallet.deposit(user.id, amount);
    this.states.clear(user.id);

    await ctx.reply(this.formatter.depositDone(amount, balance), {
      reply_markup: this.keyboards.mainMenu(),
    });
  }
}
