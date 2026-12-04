import type { IUserRepository } from "../interfaces/IUserRepository";
import type { User } from "../models/User";
import { BotError } from "../errors/BotError";

/* Единственное место, через которое меняется баланс. */
export class WalletService {
  constructor(private readonly users: IUserRepository) {}

  getBalance(userId: number): number {
    return this.requireUser(userId).balance;
  }

  /* Пополняет баланс и возвращает новое значение */
  deposit(userId: number, amount: number): number {
    const user = this.requireUser(userId);
    user.deposit(amount);
    this.users.save(user);
    return user.balance;
  }

  /* Снимает с баланса и возвращает новое значение */
  withdraw(userId: number, amount: number): number {
    const user = this.requireUser(userId);
    user.withdraw(amount);
    this.users.save(user);
    return user.balance;
  }

  private requireUser(userId: number): User {
    const user = this.users.findById(userId);
    if (!user) {
      throw new BotError("Пользователь не найден. Нажмите /start");
    }
    return user;
  }
}
