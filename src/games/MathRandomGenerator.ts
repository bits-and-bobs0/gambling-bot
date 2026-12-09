import type { IRandomGenerator } from "../interfaces/IRandomGenerator";
const crypto = require("node:crypto");

/* Реализация случайности  */
export class MathRandomGenerator implements IRandomGenerator {
  nextInt(min: number, max: number): number {
    return crypto.randomInt(min, max + 1);
  }
}
