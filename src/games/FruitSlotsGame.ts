import { BaseGame } from "./BaseGame";
import type { GameChoice, GameResult } from "../interfaces/IGame";

/* Шаблон для каждого значака в слотах */
interface slotsSymbol {
    label: string;
    weight: number;
    multiplier: number;
}

/* Слоты.*/
export class FruitSlotsGame extends BaseGame {
    readonly id = "slots";
    readonly title = "🎰 Слоты";
    readonly description = "Классические слоты, где нужно собрать 3 одинаковые фигуры в ряд (горизонталь / вертикаль / диагональ)\n"; 

    readonly fieldSize = 3;

    getChoices(): GameChoice[] {
        return [
            {id: "spin", label: "🕹️ Крутить"}
        ];
    }

    play(bet: number, choiceId: string): GameResult {  
        let rawNumbers: number[] = [];
        for (let i = 0; i < this.fieldSize * this.fieldSize; i++){
            rawNumbers.push(this.random.nextInt(0, 100))
        }

        const gameField: slotsSymbol[] = this.fillField(rawNumbers);

        let text = `Слоты показали следующую комбинацию:`;
        for (let i = 0; i < this.fieldSize * this.fieldSize; i++){
            if (i % this.fieldSize === 0) text += `\n`;
            text += gameField[i].label + ` `;
        }

        const multiplier: number = this.calculateMultiplier(gameField);

        text += `\n\nВаш мультипликатор - x${multiplier}`
        
        return multiplier === 0 ? this.lose(text) : this.win(bet, text, multiplier) 
    }
    
    private fillField(rawNumbers: number[]): slotsSymbol[] {
        const symbols = [
            {label: "🍒", weight: 35, multiplier: 2},
            {label: "🍋", weight: 25, multiplier: 3},
            {label: "🍇", weight: 18, multiplier: 5},
            {label: "🔔", weight: 12, multiplier: 10},
            {label: "💎", weight: 7, multiplier: 25},
            {label: "7️⃣", weight: 3, multiplier: 50}
        ];
    
        return rawNumbers.map((randomNum) => {
            let totalWeight: number = 0;
    
            for (const symbol of symbols) {
                totalWeight += symbol.weight;
                if (randomNum <= totalWeight) {
                    return symbol;
                }
            }

            return symbols[0];
        });
    }

    private calculateMultiplier(gameField: slotsSymbol[]): number {
        const winningLines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5 ,8],
            [0 ,4 ,8],
            [2, 4 ,6]
        ];
        let multiplier = 0;

        for (const line of winningLines) {
            let isLineWin = false;
            for (let i = 0; i < this.fieldSize - 1; i++){
                if (gameField[line[i]] !== gameField[line[i+1]]) {
                    isLineWin = false;
                    break;
                }
                isLineWin = true;
            }

            if (isLineWin) {
                multiplier += gameField[line[0]].multiplier;
            }
        }

        return multiplier;
    }
}