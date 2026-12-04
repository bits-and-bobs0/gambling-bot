import type { User } from "../models/User";

/* Контракт хранилища пользователей. */
export interface IUserRepository {
  findById(id: number): User | undefined;
  save(user: User): void;
}
