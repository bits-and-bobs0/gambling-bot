import type { IStateStore, DialogState } from "../interfaces/IStateStore";

/* Состояния диалога в памяти. Объект один на всех. */
export class InMemoryStateStore implements IStateStore {
  private readonly states = new Map<number, DialogState>();

  get(userId: number): DialogState {
    return this.states.get(userId) ?? { kind: "idle" };
  }

  set(userId: number, state: DialogState): void {
    this.states.set(userId, state);
  }

  clear(userId: number): void {
    this.states.delete(userId);
  }
}
