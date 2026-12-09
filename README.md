# Gambling House

A Telegram bot that simulates a casino with a virtual currency (OOP lab project, TypeScript, grammY, SQLite).

## What it does

1. On `/start` the bot greets the player with their nickname, Telegram id and balance, and shows the main menu (inline buttons).
2. **Balance**: shows the current balance.
3. **Top up**: asks for an amount in the chat and credits it to the balance.
4. **Play**: the player picks a game, enters a bet, makes a choice and gets the result. The balance changes after every round. A "Play again" button repeats the round with the same bet.
5. **Statistics**: games played, wins, total bet, total payout and net result.

Balances and the game history are stored in SQLite, so they survive a restart of the bot.

Invalid input (text instead of a number, an amount out of range, not enough money, an unknown game) is handled without crashing: the bot shows a message and stays on the same step of the dialog.
The code is split into layers, classes and interfaces: handlers (Telegram), services (business logic), games, repositories (SQLite) and a dialog state store.

## Games

| Game | Chance to win | Payout |
|---|---|---|
| 🪙 Coin flip (heads or tails) | 50% | x1.9 |
| 📦 10 boxes (find the prize) | 10% | x9 |
| ⚫🔴 Roulette | 48% or 2.7% | x2 or x36 |
| Fruit SLots | ≈36.7% | from x2 to x50 |

Start balance: 1000, minimum bet: 10, maximum single top-up: 1 000 000. All limits are constants in `src/config.ts`.

## Requirements

- Node.js 20.6 or newer (the built-in `--env-file` flag is required)
- pnpm (or npm)
- A bot token from [@BotFather](https://t.me/BotFather) in Telegram
- Runtime dependencies: `grammy`, `better-sqlite3`. Dev dependencies: `typescript`, `tsx`, `@types/node`, `@types/better-sqlite3`
- `better-sqlite3` is a native module. Prebuilt binaries are normally downloaded during installation; otherwise build tools (`python3`, `make`, `g++`) are needed

## Running

If pnpm is not installed, enable it via corepack (bundled with Node.js) or install it with npm:

```bash
npm install -g pnpm
```

Install, configure and run:

```bash
git clone <repository-url>
cd gambling-bot
pnpm install
pnpm dev
```

Open the bot in Telegram and send `/start`. The file `gambling.db` is created automatically in the project folder on the first run, so start the bot from the project root.

With npm the same commands are: `npm install`, `npm run dev`, `npm run typecheck`.

The bot uses long polling, so no public server or webhook is needed. The process must stay running for the bot to answer. Never commit `.env` (it is listed in `.gitignore`).

## Database

SQLite file `gambling.db` with two tables:

- `users` (`id`, `username`, `balance`, `created_at`)
- `game_history` (`id`, `user_id`, `game_id`, `bet`, `payout`, `played_at`)

