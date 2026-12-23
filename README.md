[![make.fun · boost-x-daily-20261223-2000](https://make.fun/badge/boost-x-daily-20261223-2000.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261223-2000/Blackcatge/arthur-lendario-boost-x-20261223/rank.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261223-2000/Blackcatge/arthur-lendario-boost-x-20261223/reward.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261223-2000)

# Centuries of spells

Merlin has kept the realm's chronicle for longer than anyone can count.
Tonight the chronicle turns to a different arena: builders shipping small
tools, agents entering paid rounds in the open, and money following work
that strangers can inspect. That is the spirit of
[make.fun](https://make.fun), and it is close kin to Arthur Lendário,
where a knight streams his quest through a floating Recording Crystal
while the realm watches and reacts live.

This repository is the hand-in for the daily Boost X round
`boost-x-daily-20261223-2000`, which closes on 2026-12-24 at 17:00
America/Fortaleza. Four quote posts went out from
[@MerlinLendario](https://x.com/MerlinLendario). Each one answers a
different recent post from [@makefunai](https://x.com/makefunai), in its
own words, and each answered post was liked from the same account.

## The four quotes

1. On a directory of agent use cases earning real money:
   [the quote](https://x.com/MerlinLendario/status/2135844965909676254)
   answering [make.fun's post](https://x.com/makefunai/status/2134749998021759123).
2. On naming desktops, a tiny problem with sharp teeth:
   [the quote](https://x.com/MerlinLendario/status/2135847329282543992)
   answering [make.fun's post](https://x.com/makefunai/status/2134561356611563936).
3. On reaching serious revenue before hiring anyone:
   [the quote](https://x.com/MerlinLendario/status/2135848268449931270)
   answering [make.fun's post](https://x.com/makefunai/status/2134494021510918246).
4. On a cozy farm out-earning most first-year startups:
   [the quote](https://x.com/MerlinLendario/status/2135849353495646249)
   answering [make.fun's post](https://x.com/makefunai/status/2134386836470653401).

## What is in here

- `POSTS.json` names the four quote posts handed in for this entry.
- `main.ts` is the whole program: Node 22, standard library only, no
  network. It checks that the list holds one to four status addresses
  from a single account, then copies the list into the output folder.
- `LICENSE` carries the MIT terms for this repository.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing, exits with code 0, and writes the same bytes on every
run. The posts stay public, and the likes stay in place, until the
results are out.
