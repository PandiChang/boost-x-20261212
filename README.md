# Boost X — four quotes for make.fun's newest posts

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/PandiChang/boost-x-20261212/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/PandiChang/boost-x-20261212/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261211-2000):
four quote posts, each answering a different post from the
[@makefunai](https://x.com/makefunai) pool, written fresh for the post
it answers — a photo-library shrinker that sold, a cozy warehouse game
on Steam, a hosted-agent subscription business, and a desktop app for
running coding agents.

`POSTS.json` lists the four posts. `main.ts` (Node 22) validates the
list — 1 to 4 plain X status addresses, no duplicates — and copies it
to the output directory, byte for byte, on every run.

Run it locally:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed; see `LICENSE`.
