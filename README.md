# BTC Next Friday Call

[![Bitcoin Next Friday: One Number, One Reason](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![Rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/nimonandang15/btc-next-friday-call/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![Reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/nimonandang15/btc-next-friday-call/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

One number, one reason: a single exact Bitcoin USD price call for Friday,
Dec 18, 2026, with the one market mechanism behind it.

## The call

Bitcoin closes Friday, Dec 18 at $48,140: quarterly options expiry pins spot
to the $48,000 strike, because dealer hedging sells every rally away from it.

## Why this line

- **One exact figure** — $48,140, checkable against Friday's print, not a
  range or a direction.
- **One dated reason** — Dec 18 is the quarterly options expiry; pinning
  toward the big $48,000 strike is the mechanism a trader can verify in the
  open interest.
- **No hedge, no hype** — spot was stalling under $50,000 into the expiry
  week, so the call sits just above spot and below the round number the
  market had already rejected.

## Run it

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (falling back to `./output/entry.txt`
when `/output` is not writable) and prints the character count. The entry is
well inside the 1–160 character gate.

## License

MIT — see `LICENSE`.
