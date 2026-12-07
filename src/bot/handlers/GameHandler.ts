import type { Bot, Context } from "grammy";
import type { IHandler } from "../../interfaces/IHandler";
import type { IStateStore } from "../../interfaces/IStateStore";
import type { GameRegistry } from "../../games/GameRegistry";
import type { GameService } from "../../services/GameService";
import type { WalletService } from "../../services/WalletService";
import type { UserResolver } from "../UserResolver";
import type { KeyboardFactory } from "../KeyboardFactory";
import type { MessageFormatter } from "../MessageFormatter";
import { Callbacks } from "../callbacks";
import { BotError } from "../../errors/BotError";
import { parseAmount } from "../../utils/parseAmount";
import { MIN_BET } from "../../config";

/* Игровой раздел */
export class GameHandler implements IHandler {
  constructor(
    private readonly resolver: UserResolver,
    private readonly registry: GameRegistry,
    private readonly gameService: GameService,
    private readonly wallet: WalletService,
    private readonly states: IStateStore,
    private readonly keyboards: KeyboardFactory,
    private readonly formatter: MessageFormatter,
  ) {}

  register(bot: Bot): void {
    bot.callbackQuery(Callbacks.PLAY, (ctx) => this.showGames(ctx));
    bot.callbackQuery(/^game:select:/, (ctx) => this.selectGame(ctx));
    bot.callbackQuery(/^game:again:/, (ctx) => this.again(ctx));
    bot.callbackQuery(/^game:play:/, (ctx) => this.play(ctx));
  }

  /* Вызывается из InputHandler, когда пришёл текст, а мы ждали ставку. */
  async handleBetText(ctx: Context, gameId: string): Promise<void> {
    const user = this.resolver.resolve(ctx);
    const game = this.registry.get(gameId);
    const balance = this.wallet.getBalance(user.id);

    const bet = parseAmount(ctx.message?.text ?? "", MIN_BET, balance);
    this.states.clear(user.id);

    await ctx.reply(this.formatter.choosePrompt(game, bet), {
      reply_markup: this.keyboards.choices(game, bet),
    });
  }

  private async showGames(ctx: Context): Promise<void> {
    const user = this.resolver.resolve(ctx);
    this.states.clear(user.id);
    await ctx.reply(this.formatter.gamesList(), {
      reply_markup: this.keyboards.games(this.registry.getAll()),
    });
  }

  private async selectGame(ctx: Context): Promise<void> {
    const user = this.resolver.resolve(ctx);
    const [, , gameId] = (ctx.callbackQuery?.data ?? "").split(":"); // "game:select:coin"
    const game = this.registry.get(gameId);

    const balance = this.wallet.getBalance(user.id);
    if (balance < MIN_BET) {
      throw new BotError(`Недостаточно средств для минимальной ставки (${MIN_BET}). Пополните баланс.`);
    }

    this.states.set(user.id, { kind: "waiting_bet", gameId: game.id });
    await ctx.reply(this.formatter.betPrompt(game, balance), {
      reply_markup: this.keyboards.backToMenu(),
    });
  }

  private async again(ctx: Context): Promise<void> {
    const [, , gameId, betText] = (ctx.callbackQuery?.data ?? "").split(":"); // "game:again:coin:100"
    const game = this.registry.get(gameId);
    const bet = Number(betText);

    await ctx.reply(this.formatter.choosePrompt(game, bet), {
      reply_markup: this.keyboards.choices(game, bet),
    });
  }

  private async play(ctx: Context): Promise<void> {
    const user = this.resolver.resolve(ctx);
    const [, , gameId, betText, choiceId] = (ctx.callbackQuery?.data ?? "").split(":"); // "game:play:coin:100:heads"
    const bet = Number(betText);

    const outcome = this.gameService.play(user.id, gameId, bet, choiceId);

    await ctx.reply(this.formatter.gameResult(bet, outcome), {
      reply_markup: this.keyboards.afterGame(gameId, bet),
    });
  }
}
