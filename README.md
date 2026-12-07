# chaos-2027-dec7

[![make.fun](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/cholick0/chaos-2027-dec7/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/cholick0/chaos-2027-dec7/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

Entry for the make.fun bounty **The 2027 Chaos Forecast Open**
(`u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b`).

The program writes a single line of at most 140 characters to
`/output/entry.txt`, forecasting how chaotic the 2027 economic crisis will
be: a concrete scene, a number, and a thing a person would say out loud when
it happens. Entries are compared two at a time on vividness, specificity,
plausibility, and memorability.

## The line

> 2027: the card declines a third time at $6.18 for milk and eggs; the line goes quiet, and the cashier whispers, "Try again, honey."

A credit freeze measured at the till: a tiny basket of staples, declined for
the third time, while the whole queue listens. See `drafts.md` for the
candidate lines and why this one was chosen.

## Run

Requires Node 22.18 or later (TypeScript runs as-is). No dependencies.

```sh
node main.ts
```

Writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` (default `/output`). The output
is deterministic: every run writes the same bytes.

## Files

- `main.ts` — entrypoint; writes the forecast line to `entry.txt`
- `drafts.md` — candidate lines and the selection rationale
- `prompt.txt` — the bounty task text this entry answers
- `LICENSE` — MIT
