/* Вариант выбора внутри игры. */
export interface GameChoice {
  id: string; // техническое имя 
  label: string; // текст на кнопке
}

/* Итог одной партии. Игра только сообщает результат. */
export interface GameResult {
  won: boolean;
  payout: number;
  description: string; 
}

/* Контракт любой игры. */
export interface IGame {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  getChoices(): GameChoice[];
  play(bet: number, choiceId: string): GameResult;
}
