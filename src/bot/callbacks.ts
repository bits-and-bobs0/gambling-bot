/* Данные, которые мы передаём при нажатии на inline-кнопки (callback_data). */
export const Callbacks = {
  MAIN: "menu:main",
  BALANCE: "menu:balance",
  DEPOSIT: "menu:deposit",
  PLAY: "menu:play",
  STATS: "menu:stats",

  /* Строим строки вида "game:select:coin" */
  selectGame: (gameId: string) => `game:select:${gameId}`,
  play: (gameId: string, bet: number, choiceId: string) =>
    `game:play:${gameId}:${bet}:${choiceId}`,
  again: (gameId: string, bet: number) => `game:again:${gameId}:${bet}`,
};
