import type { Context } from "grammy";
import type { UserService } from "../services/UserService";
import type { User } from "../models/User";
import { BotError } from "../errors/BotError";

/* Достаёт данные из ctx и превращает их в объект User. */
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  resolve(ctx: Context): User {
    const from = ctx.from;
    if (!from) {
      throw new BotError("Не удалось определить пользователя");
    }
    const username = from.username ?? from.first_name;
    return this.userService.getOrCreate(from.id, username);
  }
}
