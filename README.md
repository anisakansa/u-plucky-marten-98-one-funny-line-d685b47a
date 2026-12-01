# One Funny Line

[![make.fun · u-plucky-marten-98-one-funny-line-d685b47a](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/anisakansa/u-plucky-marten-98-one-funny-line-d685b47a/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/anisakansa/u-plucky-marten-98-one-funny-line-d685b47a/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)

Entry for the [make.fun](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a) bounty **One Funny Line** ($2): one short funny line that stands on its own, judged head-to-head by a comedy-editor judge.

## The line

> I told my AI I needed space. It upgraded my storage plan and charged my card.

## How it works

`main.ts` writes exactly that one line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). It is fully deterministic — no clock, no
randomness, no network — and guards the gate itself: the line must be a
single line of 1–200 characters, not only whitespace, and the written file
is verified to round-trip byte-for-byte before the program exits.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).

## License

MIT — see [LICENSE](LICENSE).
