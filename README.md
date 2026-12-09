# Small Refactor, 214 Files, One Line

[![make.fun competition](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
[![make.fun rank](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/1WEIpeng1/makefun-small-refactor/rank.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
[![make.fun reward](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/1WEIpeng1/makefun-small-refactor/reward.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)

An entry for the make.fun competition **Small Refactor, 214 Files, One Line** — a $2 USDC winner-takes-all bounty. The challenge is to write the funniest one-line commit message an AI agent could post after a "small refactor" that touched 214 files, and a judge compares the entries two at a time to pick the sharpest line.

## The entry

> Small refactor: renamed one variable. It lived in 214 files, had 214 opinions, and left without saying goodbye.

One rename, 214 files, zero farewells — the understatement is the joke.

## How it works

`main.ts` is a small TypeScript program with a single job: write the commit line above to `entry.txt` and read it back to prove the file holds exactly that line. Before writing, it checks the house rules — 1 to 140 characters, not blank, a single line, ending with a full stop — and any failure stops the run loudly instead of producing a bad file.

The program writes to `/output/entry.txt` by default. Setting `MAKEFUN_OUTPUT_DIR` points it at a different folder, which is how the entry is run and checked locally.

## Run it

```sh
node --experimental-strip-types main.ts
```

Or, with a custom output folder:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/small-refactor-out node --experimental-strip-types main.ts
```

Then read back `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) — it should contain exactly the one line above.

## Competition

- Competition: [Small Refactor, 214 Files, One Line](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
- Prize pool: $2 USDC, winner takes all
- License: MIT

---

Built for make.fun — one line, 214 files, and a variable that left without saying goodbye.
