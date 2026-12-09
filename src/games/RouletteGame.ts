import { BaseGame } from "./BaseGame";
import type { GameChoice, GameResult } from "../interfaces/IGame";

/* Рулетка.*/
export class RouletteGame extends BaseGame {
    readonly id = "roulette";
    readonly title = "🔴⚫ Рулетка";
    readonly description = "Угадайте в какую секцию попадёт шарик, ставьте на:\n🔴Красный - x2\n⚫Чёрный - x2\n🟢Зеро - x36";

    protected readonly multiplier = [2, 2, 36] 

    getChoices(): GameChoice[] {
        return [
            {id: "red", label: "🔴Красный"},
            {id: "black", label: "⚫Чёрный"},
            {id: "zero", label: "🟢Зеро"}
        ];
    }

    play(bet: number, choiceId: string): GameResult {
        const sectionBlack = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];
        const sectionRed = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
        const sectionZero = [0];

        const outcome = this.random.nextInt(0, 36);

        let text = `Шарик упал в ячейку ${outcome} - `;
        let sectionWon: string = "";
        let multiplier: number = 0;

        if (sectionRed.includes(outcome)) {
            sectionWon = this.getChoices()[0].id;
            multiplier = this.multiplier[0];
            text += "🔴Красный";
        }
        else if (sectionBlack.includes(outcome)) {
            sectionWon = this.getChoices()[1].id;
            multiplier = this.multiplier[1];
            text += "⚫Чёрный";
        }
        else if (sectionZero.includes(outcome)) {
            sectionWon = this.getChoices()[2].id;
            multiplier = this.multiplier[2];
            text += "🟢Зеро";
        }

        return sectionWon === choiceId ? this.win(bet, text, multiplier) : this.lose(text)
    }   
}