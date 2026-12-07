import { BotError } from "../errors/BotError";

/* Превращает текст пользователя в целое число в диапазоне [min, max] или бросает BotError. */
export function parseAmount(text: string, min: number, max: number): number {
  const cleaned = text.trim().replace(/\s+/g, "");

  if (!/^\d+$/.test(cleaned)) {
    throw new BotError("Введите целое положительное число, например 500");
  }

  const amount = Number(cleaned);
  if (amount < min || amount > max) {
    throw new BotError(`Сумма должна быть от ${min} до ${max}`);
  }
  return amount;
}
