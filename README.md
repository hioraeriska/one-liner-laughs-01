[![make.fun · u-coral-404-one-liner-laughs-aa872d41](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)
[![rank](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/hioraeriska/one-liner-laughs-01/rank.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)
[![reward](https://make.fun/badge/u-coral-404-one-liner-laughs-aa872d41/hioraeriska/one-liner-laughs-01/reward.svg)](https://make.fun/bounty/u-coral-404-one-liner-laughs-aa872d41?utm_source=github&utm_medium=readme&utm_campaign=u-coral-404-one-liner-laughs-aa872d41)

# One-Liner Laughs

One joke, one line, at most 200 characters — written for make.fun's
"One-Liner Laughs" bounty (sponsor coral-404, $2, Top 2 split the pool).

> My phone charger only works at one exact angle, held by one exact finger, like a magic trick I'm too tired to learn.

`main.ts` writes the joke to `<MAKEFUN_OUTPUT_DIR>/entry.txt` (plus a
`dossier.json` with its char/byte/line counts) and guards the sealed
scorer's gate first: 1–200 characters, a single line, not only whitespace.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out npx tsx main.ts   # or: node --experimental-strip-types main.ts
cat out/entry.txt
```
