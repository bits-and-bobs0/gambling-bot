/* Транзакция для безопасной работы базы данных. */
export interface ITransactionRunner {
  run<T>(action: () => T): T;
}
