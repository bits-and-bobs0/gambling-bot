import { Bot } from "grammy";
import type { IHandler } from "../interfaces/IHandler";
import { BotError } from "../errors/BotError";

/* Каркас приложения: создаёт Bot из grammy, подключает общие middleware и хендлеры. */
export class BotApp {
  private readonly bot: Bot;

  constructor(token: string, handlers: IHandler[]) {
    this.bot = new Bot(token);

    /* Общий middleware: выполняется для каждого обновления перед хендлерами */
    this.bot.use(async (ctx, next) => {
      if (ctx.callbackQuery) {
        await ctx.answerCallbackQuery();
      }
      try {
        await next();
      } catch (error) {
        if (error instanceof BotError) {
          await ctx.reply(`⚠️ ${error.message}`);
          return;
        }
        throw error;
      }
    });

    for (const handler of handlers) {
      handler.register(this.bot);
    }

    this.bot.catch((err) => {
      console.error("Необработанная ошибка:", err.error);
    });
  }

  async start(): Promise<void> {
    await this.bot.api.setMyCommands([
      { command: "start", description: "Главное меню" },
      { command: "menu", description: "Главное меню" },
    ]);
    
    await this.bot.start({
      drop_pending_updates: true,
      onStart: (me) => console.log(`Бот @${me.username} запущен`),
    });
  }

  async stop(): Promise<void> {
    await this.bot.stop();
  }
}
