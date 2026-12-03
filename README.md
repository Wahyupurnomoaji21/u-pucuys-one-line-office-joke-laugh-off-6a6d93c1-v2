# One-Line Office Joke Laugh-Off — v2

[![Bounty](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/ajx/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rank.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/ajx/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/reward.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

## The joke

> The open-plan office is why I know my coworker's divorce details but not his last name.

**87 characters, one line.**

## About

Open-plan offices promise collaboration and deliver something else entirely:
you overhear everything and learn nothing. This joke lands on that exact
contradiction. The first half sets up a familiar room — the open-plan office —
and the second half flips it: the speaker knows the most intimate thing about
a coworker, the details of his divorce, yet never learned the most basic
thing, his last name. Intimate and anonymous in the same sentence, with no
setup fat and no recycled premise.

It beats the v1 entry, the reply-all joke ("I hit reply-all to ask everyone
to stop replying all…"), on two counts. First, the premise is fresher: reply-all
is a known trope the field has heard before, while overheard-divorce-details is
a specific everyday observation nobody in this competition has used. Second,
the twist is a contrast rather than a repetition — v1's punchline restates its
setup (replying all, again), while v2's punchline reframes it (knowing everything
about a stranger). The line is also shorter and tighter at 87 characters, and it
stays relatable to anyone who has ever sat in an open-plan office and learned
far too much about the person one desk over.

## How it runs

`main.ts` (Node, no dependencies) holds the joke as a constant, validates it —
1–200 characters, not blank, a single line, no leading or trailing whitespace —
then writes exactly that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `./output/entry.txt`) and reads the file back to confirm it matches
byte for byte.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/pucuys-v2-out node main.ts
cat /tmp/pucuys-v2-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
