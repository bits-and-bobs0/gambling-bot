
/* Все конфигурационные константы проекта */
export const START_BALANCE = 1000;         /* сколько монет получает новичок */
export const MIN_BET = 10;                 /* минимальная ставка */
export const MAX_DEPOSIT = 1000000;        /* максимум за одно пополнение */
export const DB_PATH = "data/gambling.db"; /* файл базы SQLite */

/* Токен берём из переменных окружения */
export function getBotToken(): string {
  const token = process.env.BOT_TOKEN;
  if (!token) {
    throw new Error("BOT_TOKEN не найден.");
  }
  return token;
}
