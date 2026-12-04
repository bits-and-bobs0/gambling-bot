import { BotError } from "../errors/BotError";

/* Модель пользователя. Поля приватные, баланс меняется только через deposit/withdraw. */
export class User {
  constructor(
    private readonly _id: number, 
    private _username: string,
    private _balance: number,
  ) {}

  get id(): number {
    return this._id;
  }

  get username(): string {
    return this._username;
  }

  set username(value: string) {
    this._username = value;
  }

  get balance(): number {
    return this._balance;
  }

  canAfford(amount: number): boolean {
    return this._balance >= amount;
  }

  deposit(amount: number): void {
    User.assertValidAmount(amount);
    this._balance += amount;
  }

  withdraw(amount: number): void {
    User.assertValidAmount(amount);
    if (!this.canAfford(amount)) {
      throw new BotError(`Недостаточно средств. Ваш баланс: ${this._balance}`);
    }
    this._balance -= amount;
  }

  private static assertValidAmount(amount: number): void {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new BotError("Сумма должна быть целым положительным числом");
    }
  }
}
