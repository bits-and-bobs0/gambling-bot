import type { IUserRepository } from "../interfaces/IUserRepository";
import { User } from "../models/User";
import { START_BALANCE } from "../config";

/* Находит или регистрирует нового пользователя */
export class UserService {
  constructor(private readonly users: IUserRepository) {}

  getOrCreate(id: number, username: string): User {
    const existing = this.users.findById(id);

    if (existing) {
      if (existing.username !== username) {
        existing.username = username;
        this.users.save(existing);
      }
      return existing;
    }

    const user = new User(id, username, START_BALANCE);
    this.users.save(user);
    return user;
  }
}
