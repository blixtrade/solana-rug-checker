<p align="center">
  <img src="assets/hero.png" alt="Solana Rug Checker" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/discord.svg" alt="discord" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/solana-rug-checker/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/solana-rug-checker?style=for-the-badge&logo=github&color=8b5cf6&labelColor=0b101b" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/Solana-9945ff?style=for-the-badge&logo=solana&logoColor=white&labelColor=0b101b">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Hub (45+ Tools)</a></b> ·
  <b><a href="https://memecoinapi.com">🔌 Memecoin API</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ @blixtrade Org</a></b>
</p>

---

# Solana Rug Checker

Rug pull scanner for Solana and pump.fun tokens. Checks the contract, the holders and the liquidity, and gives a 0 to 100 risk score with a plain-English reason for every point.

[![npm version](https://img.shields.io/npm/v/solana-rug-checker?color=14f195)](https://www.npmjs.com/package/solana-rug-checker) [![npm downloads](https://img.shields.io/npm/dm/solana-rug-checker)](https://www.npmjs.com/package/solana-rug-checker) [![GitHub stars](https://img.shields.io/github/stars/blixtrade/solana-rug-checker?style=flat&color=14f195)](https://github.com/blixtrade/solana-rug-checker/stargazers) ![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-5FA04E?logo=node.js&logoColor=white) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![Website](https://img.shields.io/badge/website-blixtrade.github.io-8b5cf6)](https://blixtrade.github.io/solana-rug-checker/) [![CI](https://github.com/blixtrade/solana-rug-checker/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/solana-rug-checker/actions/workflows/test.yml) [![Good first issues](https://img.shields.io/github/issues/blixtrade/solana-rug-checker/good%20first%20issue?label=good%20first%20issues&color=7c3aed)](https://github.com/blixtrade/solana-rug-checker/labels/good%20first%20issue)

<p align="center">
  <img src="assets/demo.svg" alt="solana-rug-checker terminal demo" width="820">
</p>

<p align="center">
  <b>Building a bot, scanner, or AI agent?</b> <a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=solana-rug-checker"><b>memecoinapi.com</b></a> gives you 88 hosted Solana, pump.fun &amp; multi-chain endpoints + live WebSocket + hosted MCP. &nbsp;<a href="https://memecoinapi.com/keys?utm_source=github&utm_medium=readme&utm_campaign=solana-rug-checker"><b>Get an API key &rarr;</b></a>
</p>


> Free and open source, part of the [Blix Trade](https://github.com/blixtrade) toolkit. For the live version with AI ratings on every coin, wallet tracking and one-click trading at 0% fees, see **[BLIX, the Solana memecoin terminal](https://blixvip.com/rug-pull-scanner?utm_source=github&utm_medium=readme&utm_campaign=solana-rug-checker)**.

## What it does

- Mint authority and freeze authority, read straight from the chain.
- Token-2022 traps: transfer taxes, permanent delegates (an authority that can take tokens from any wallet), transfer hooks, non-transferable tokens and frozen-by-default accounts.
- Holder concentration with pools left out, insider-flagged holders, and how much the creator still holds.
- Liquidity of the deepest pool, pool age, and the honeypot pattern (plenty of buys, zero sells).
- Coins still on the pump.fun bonding curve are recognised and not mistaken for zero liquidity.
- Exit code 2 when the score is at or above `--fail-on`, so you can use it in scripts and bots.

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer. There is nothing else to install: no dependencies, no API keys.

Run it with npx (no install):

```bash
npx -y solana-rug-checker <mint>
```

Or clone it:

```bash
git clone https://github.com/blixtrade/solana-rug-checker.git
cd solana-rug-checker
node bin/rug-check.js <mint>
```

To get a `rug-check` command on your PATH, run `npm link` inside the folder.

## Example output

Real output from a run on 18 November 2026:

```text
DacityCoin (DCTY)  9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump
$0.01362  ·  mcap $12.89M  ·  liquidity $448.6K  ·  24h volume $32.60M  ·  age 30d  ·  38,388 holders

Risk score 5/100  LOW RISK

  ▲ Insider network of 52 wallets
    RugCheck found wallets connected by transfers around the launch.
  ✔ Mint authority revoked
    No new tokens can be created.
  ✔ Freeze authority revoked
    Wallets cannot be frozen.
  ✔ Top 10 wallets hold 15.9%
    Supply is spread out.
  ✔ Creator holds 0%
    The deployer wallet holds none of the supply (sold or never bought).
  ✔ Liquidity is $448,583
    Deepest pool is on pumpswap.

A low score is not a guarantee. This checks the contract and the holders, not the team.
```

## Options

```text
solana-rug-checker: rug pull scanner for Solana and pump.fun tokens

Usage:
  rug-check <mint> [<mint> ...] [options]

Options:
  --json              Print the full result as JSON
  --csv               Print RFC 4180 CSV summary table
  --batch-file <path> Read newline-separated mints from a file (# comments ignored)
  --only-risky        Show only tokens scoring CAUTION or HIGH RISK (score >= 25)
  --fail-on <n>       Exit with code 2 when the risk score is n or higher (default 60)
  --version, -v       Show package version
  --help              Show this help

Risk score: 0 to 24 low, 25 to 59 caution, 60 to 100 high.
```

## How it works

- Three sources are read in parallel: the Solana RPC (mint account and extensions), RugCheck (holders, insiders, extra risks) and DexScreener (pools and trading activity).
- If one source is down, the check still runs on the other two and says what was not checked.
- Each finding adds points; the score is capped at 100. 0 to 24 is low, 25 to 59 caution, 60 and up high risk.

## Limits

- A low score is not a guarantee. It checks the contract and the holders, not the team, the narrative or a coordinated dump.
- Holder data comes from RugCheck and can lag the chain by a few minutes on brand-new coins.

## Development

```bash
npm test
```

Tests run offline against fixtures, so they never depend on a live API.

## Contributing

Pull requests are welcome, and first-timers are too. Pick an issue labelled [good first issue](https://github.com/blixtrade/solana-rug-checker/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or [help wanted](https://github.com/blixtrade/solana-rug-checker/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22), comment that you are taking it, and read [CONTRIBUTING.md](CONTRIBUTING.md). No API keys needed: the tests run offline.

[![Contributors](https://contrib.rocks/image?repo=blixtrade/solana-rug-checker)](https://github.com/blixtrade/solana-rug-checker/graphs/contributors)

## Multi-Chain Rug Checkers from Blix Trade

Scanning tokens beyond Solana? Check out the full zero-dependency rug checker suite:

| Repo | Chain Coverage |
|---|---|
| **solana-rug-checker** *(this repo)* | Solana & pump.fun (mint/freeze, Token-2022, RugCheck, DexScreener) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot & tax simulator |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode & proxy scanner |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Aerodrome & Uniswap rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot & rug scanner |
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Polygon, Avalanche, Robinhood, Solana, Sui, TON) |

## More free Solana tools from Blix Trade

| Tool | What it does |
|---|---|
| [solana-bubble-map](https://github.com/blixtrade/solana-bubble-map) | Holder bubble map for any Solana or pump.fun token. |
| [pump-fun-tracker](https://github.com/blixtrade/pump-fun-tracker) | Every new pump.fun launch on Solana, live in your terminal, the moment it is created. |
| [solana-memecoin-screener](https://github.com/blixtrade/solana-memecoin-screener) | Screen trending, new and boosted Solana memecoins from the terminal. |
| [solana-wallet-tracker](https://github.com/blixtrade/solana-wallet-tracker) | Follow any Solana wallets and see every memecoin buy and sell they make: token, size in SOL and USD, and a Solscan link. |
| [solana-pnl-tracker](https://github.com/blixtrade/solana-pnl-tracker) | Profit and loss for any Solana wallet's memecoin trades, worked out from its on-chain transactions. |
| [solana-whale-tracker](https://github.com/blixtrade/solana-whale-tracker) | Big buys and sells on any Solana token: net whale flow, every large trade with a Solscan link, and leaderboards of the wallets buying and dumping the most. |
| [memecoin-paper-trading](https://github.com/blixtrade/memecoin-paper-trading) | Practise Solana memecoin trading with fake SOL at real prices. |
| [memecoin-alert-bot](https://github.com/blixtrade/memecoin-alert-bot) | pump.fun alerts in Telegram and Discord. |
| [pump-fun-mcp](https://github.com/blixtrade/pump-fun-mcp) | An MCP server that gives Claude, Cursor and other AI assistants six Solana memecoin research tools: token info, rug check, top holders, a screener, whale trades and wallet trades. |

Want all of this in one place, live, with AI on every coin? **[Open BLIX](https://blixvip.com/?utm_source=github&utm_medium=readme&utm_campaign=solana-rug-checker)**: the Solana memecoin terminal with 0% trading fees.

Need programmatic data for bots, dashboards, or agents? **[memecoinapi.com](https://memecoinapi.com/?utm_source=github&utm_medium=readme-footer&utm_campaign=solana-rug-checker)** — 88 Solana, pump.fun & multi-chain endpoints + live WebSocket ([get an API key →](https://memecoinapi.com/keys?utm_source=github&utm_medium=readme-footer&utm_campaign=solana-rug-checker)).

## Disclaimer

This is research software, not financial advice. Memecoins are extremely volatile and most go to zero. Never trade more than you can afford to lose. The data comes from free third-party APIs that can be wrong, late or unavailable.

## Programmatic usage

```js
import { check } from "solana-rug-checker";

const result = await check("So11111111111111111111111111111111111111112");
console.log(result.score, result.verdict, result.findings);
```

## License

[MIT](LICENSE)
