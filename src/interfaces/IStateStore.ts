/* Чего бот сейчас ждёт от конкретного пользователя. */
export type DialogState =
  | { kind: "idle" } /* ничего не ждёт */
  | { kind: "waiting_deposit" } /* ждёт сумму пополнения */
  | { kind: "waiting_bet"; gameId: string }; /* ждёт ставку для игры gameId */

/* Хранилище состояний диалога (по одному на каждого пользователя). */
export interface IStateStore {
  get(userId: number): DialogState;
  set(userId: number, state: DialogState): void;
  clear(userId: number): void;
}
