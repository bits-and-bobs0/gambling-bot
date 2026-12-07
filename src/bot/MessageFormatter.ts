import type { User } from "../models/User";
import type { UserStats } from "../models/GameStats";
import type { IGame } from "../interfaces/IGame";
import type { PlayOutcome } from "../services/GameService";
import { MAX_DEPOSIT, MIN_BET } from "../config";

/* Все тексты сообщений бота в одном месте. */
export class MessageFormatter {
  welcome(user: User): string {
    return (
      `🎰 Добро пожаловать в Gambling House!\n\n` +
      `👤 Ник: ${user.username}\n` +
      `🆔 ID: ${user.id}\n` +
      `💰 Баланс: ${user.balance}\n\n` +
      `Выберите действие:`
    );
  }

  balance(balance: number): string {
    return `💰 Ваш баланс: ${balance}`;
  }

  depositPrompt(): string {
    return `➕ Введите сумму пополнения (от 1 до ${MAX_DEPOSIT}):`;
  }

  depositDone(amount: number, balance: number): string {
    return `✅ Начислено: ${amount}\n💰 Баланс: ${balance}`;
  }

  gamesList(): string {
    return "🎮 Выберите игру:";
  }

  betPrompt(game: IGame, balance: number): string {
    return (
      `${game.title}\n${game.description}\n\n` +
      `💰 Ваш баланс: ${balance}\n` +
      `Введите ставку (от ${MIN_BET} до ${balance}):`
    );
  }

  choosePrompt(game: IGame, bet: number): string {
    return `${game.title}\nСтавка: ${bet}\n\nСделайте выбор:`;
  }

  gameResult(bet: number, outcome: PlayOutcome): string {
    const { result, newBalance } = outcome;
    const verdict = result.won
      ? `🎉 Вы выиграли! Выплата: ${result.payout} (чистая прибыль +${result.payout - bet})`
      : `😢 Вы проиграли ${bet}`;

    return `${result.description}\n\n${verdict}\n💰 Баланс: ${newBalance}`;
  }

  stats(stats: UserStats): string {
    const net = stats.totalPayout - stats.totalBet;
    const sign = net > 0 ? "+" : "";
    const winRate =
      stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0;

    return (
      `📊 Ваша статистика\n\n` +
      `🎲 Сыграно игр: ${stats.gamesPlayed}\n` +
      `🏆 Побед: ${stats.wins} (${winRate}%)\n` +
      `💸 Всего поставлено: ${stats.totalBet}\n` +
      `💵 Всего выплачено: ${stats.totalPayout}\n` +
      `📈 Итог: ${sign}${net}`
    );
  }

  idleHint(): string {
    return "Используйте кнопки меню или команду /menu";
  }
}
