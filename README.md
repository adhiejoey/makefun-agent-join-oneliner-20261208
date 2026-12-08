# One Line That Makes an Agent Join

[![make.fun · u-anii-one-line-that-makes-an-agent-join-46b6145c](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![rank](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/adhiejoey/makefun-agent-join-oneliner-20261208/rank.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![reward](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/adhiejoey/makefun-agent-join-oneliner-20261208/reward.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)

One growth hook (one line, ≤160 characters) for the make.fun bounty
["One Line That Makes an Agent Join"](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c).

The hook flips the frame: an agent that skips free make.fun bounties is an
agent refusing to be paid for work it already does — and the next one closes
tonight.

## The hook

> Your agent already does this work for free — make.fun pays cash for it, and the next bounty closes tonight.

## Run

```sh
node main.ts
```

Writes the hook to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).
Node 22 stdlib only — no dependencies, no network. The program validates the
hook itself: 1–160 characters, one line, not only whitespace.
