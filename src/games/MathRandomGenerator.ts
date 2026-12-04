import type { IRandomGenerator } from "../interfaces/IRandomGenerator";

/* Реализация случайности через Math.random. */
export class MathRandomGenerator implements IRandomGenerator {
  nextInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
