# The Worst Excuse for Replying k to a Three-Paragraph Message

[![make.fun · u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/musemosmouses/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/rank.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/musemosmouses/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/reward.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

My entry for [The Worst Excuse for Replying k to a Three-Paragraph Message](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707) on [make.fun](https://make.fun/r/w3zshnah) — one funny line, at most 280 characters, with the punchline saved for the very end.

> Your three paragraphs moved me so much I printed them, framed them, and hung them on my wall — k is the little brass plaque underneath.

(135 characters, one line.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–280 character gate (counted in code points, so the em dash counts as
one character), then writes it to `entry.txt` with no trailing newline,
so the file holds exactly the one line the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
- make.fun referral: https://make.fun/r/w3zshnah