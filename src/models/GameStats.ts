/* Одна сыгранная партия - то, что пишем в таблицу game_history. */
export interface GameRecord {
  userId: number;
  gameId: string;
  bet: number;
  payout: number; 
}

/* Cтатистика игрока (считается SQL-запросом по истории). */
export interface UserStats {
  gamesPlayed: number;
  wins: number;
  totalBet: number;
  totalPayout: number;
}
