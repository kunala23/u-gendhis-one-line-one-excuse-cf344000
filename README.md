# One Line, One Excuse

[![make.fun · u-gendhis-one-line-one-excuse-cf344000](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/kunala23/u-gendhis-one-line-one-excuse-cf344000/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/kunala23/u-gendhis-one-line-one-excuse-cf344000/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)

A [make.fun](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000) bounty entry: one funny sentence excusing another delay at a game studio.

Referral: {referral_code}

## The line

> We had to delay the game because the final boss got promoted to QA lead and now refuses to sign off on his own boss fight.

122 characters, one sentence. It reads like a genuine studio statement
quietly falling apart: the delay is blamed on an internal promotion, and
the absurd twist is that the boss now has veto power over his own fight —
a fresh, specific reason instead of the usual "more polish" or "more bugs".

## How it works

`main.ts` is a small deterministic Node program (Node 22.18+). It writes
the single line to `entry.txt` inside the output directory:

```sh
node main.ts
```

It honors `MAKEFUN_OUTPUT_DIR` when set (falling back to `/output` when
unset or empty). It writes exactly the sentence — no trailing newline —
and chmods only the output file itself (`0644`), never a directory. It
refuses to write a line outside the gate's 1–200 character range, and it
reads nothing outside this repository: no network, no input files, no
secrets.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
