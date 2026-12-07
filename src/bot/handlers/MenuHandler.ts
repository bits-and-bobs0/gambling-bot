import type { Bot, Context } from "grammy";
import type { IHandler } from "../../interfaces/IHandler";
import type { IStateStore } from "../../interfaces/IStateStore";
import type { WalletService } from "../../services/WalletService";
import type { StatsService } from "../../services/StatsService";
import type { UserResolver } from "../UserResolver";
import type { KeyboardFactory } from "../KeyboardFactory";
import type { MessageFormatter } from "../MessageFormatter";
import { Callbacks } from "../callbacks";

/* Главное меню, баланс и статистика. */
export class MenuHandler implements IHandler {
  constructor(
    private readonly resolver: UserResolver,
    private readonly wallet: WalletService,
    private readonly stats: StatsService,
    private readonly states: IStateStore,
    private readonly keyboards: KeyboardFactory,
    private readonly formatter: MessageFormatter,
  ) {}

  register(bot: Bot): void {
    bot.command(["start", "menu"], (ctx) => this.showMainMenu(ctx));
    bot.callbackQuery(Callbacks.MAIN, (ctx) => this.showMainMenu(ctx));
    bot.callbackQuery(Callbacks.BALANCE, (ctx) => this.showBalance(ctx));
    bot.callbackQuery(Callbacks.STATS, (ctx) => this.showStats(ctx));
  }

  private async showMainMenu(ctx: Context): Promise<void> {
    const user = this.resolver.resolve(ctx);
    this.states.clear(user.id);
    await ctx.reply(this.formatter.welcome(user), {
      reply_markup: this.keyboards.mainMenu(),
    });
  }

  private async showBalance(ctx: Context): Promise<void> {
    const user = this.resolver.resolve(ctx);
    const balance = this.wallet.getBalance(user.id);
    await ctx.reply(this.formatter.balance(balance), {
      reply_markup: this.keyboards.mainMenu(),
    });
  }

  private async showStats(ctx: Context): Promise<void> {
    const user = this.resolver.resolve(ctx);
    const stats = this.stats.getStats(user.id);
    await ctx.reply(this.formatter.stats(stats), {
      reply_markup: this.keyboards.mainMenu(),
    });
  }
}
