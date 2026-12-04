/* Контракт для генератора рандома */
export interface IRandomGenerator {
  nextInt(min: number, max: number): number;
}
