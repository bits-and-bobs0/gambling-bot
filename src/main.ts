import { BotApp } from "./bot/BotApp";
import { KeyboardFactory } from "./bot/KeyboardFactory";
import { MessageFormatter } from "./bot/MessageFormatter";
import { UserResolver } from "./bot/UserResolver";
import { MenuHandler } from "./bot/handlers/MenuHandler";
import { DepositHandler } from "./bot/handlers/DepositHandler";
import { GameHandler } from "./bot/handlers/GameHandler";
import { InputHandler } from "./bot/handlers/InputHandler";
import { getBotToken, DB_PATH } from "./config";
import { Database } from "./database/Database";
import { SqliteUserRepository } from "./database/SqliteUserRepository";
import { SqliteGameHistoryRepository } from "./database/SqliteGameHistoryRepository";
import { BoxesGame } from "./games/BoxesGame";
import { CoinFlipGame } from "./games/CoinFlipGame";
import { RouletteGame } from "./games/RouletteGame";
import { FruitSlotsGame } from "./games/FruitSlotsGame";
import { GameRegistry } from "./games/GameRegistry";
import { MathRandomGenerator } from "./games/MathRandomGenerator";
import { GameService } from "./services/GameService";
import { StatsService } from "./services/StatsService";
import { UserService } from "./services/UserService";
import { WalletService } from "./services/WalletService";
import { InMemoryStateStore } from "./state/InMemoryStateStore";

/* Главная точка входа */
async function main(): Promise<void> {
  // --- Данные ---
  const db = new Database(DB_PATH);
  const userRepository = new SqliteUserRepository(db);
  const historyRepository = new SqliteGameHistoryRepository(db);

  // --- Игры ---
  const random = new MathRandomGenerator();
  const registry = new GameRegistry([new CoinFlipGame(random), new BoxesGame(random), new RouletteGame(random), new FruitSlotsGame(random)]);

  // --- Бизнес-логика ---
  const userService = new UserService(userRepository);
  const walletService = new WalletService(userRepository);
  const statsService = new StatsService(historyRepository);
  const gameService = new GameService(registry, walletService, historyRepository, db);

  // --- Telegram ---
  const states = new InMemoryStateStore();
  const keyboards = new KeyboardFactory();
  const formatter = new MessageFormatter();
  const resolver = new UserResolver(userService);

  const menuHandler = new MenuHandler(resolver, walletService, statsService, states, keyboards, formatter);
  const depositHandler = new DepositHandler(resolver, walletService, states, keyboards, formatter);
  const gameHandler = new GameHandler(resolver, registry, gameService, walletService, states, keyboards, formatter);
  const inputHandler = new InputHandler(resolver, states, depositHandler, gameHandler, keyboards, formatter);

  const app = new BotApp(getBotToken(), [menuHandler, depositHandler, gameHandler, inputHandler]);

  process.once("SIGINT", () => void app.stop());
  process.once("SIGTERM", () => void app.stop());

  await app.start();
  db.close();
}

main().catch((error) => {
  console.error("Ошибка запуска:", error);
  process.exit(1);
});
