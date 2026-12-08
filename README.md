# Shorts Formula — Best AI Shorts Formula

[![make.fun](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/debasedd/shorts-formula-20261208/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/debasedd/shorts-formula-20261208/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

Entry for the [Best AI Shorts Formula — Lock Hook, Caption & Retention](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703) bounty on make.fun.

## What it is

`main.ts` writes a single repeatable AI Shorts formula to `entry.txt` — a
278-character formula with three locks:

- **Hook lock** — the exact 0–2 second frame (phone alarm at 06:00), the first
  on-screen line, and the open loop it plants.
- **Caption lock** — word-by-word captions, font, highlight rule, placement.
- **Retention lock** — a second-by-second beat map applied to the example
  Short *"I Let My AI Farm a Testnet While I Slept"*, ending on the payoff
  plus the question tomorrow's Short answers, and carried into the next
  episode in the series.

## Run

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (or `/output` when unset).
Deterministic: the same bytes on every run.
