# Boost X Daily 20261210

![make.fun competition](https://make.fun/badge/competition/boost-x-daily-20261210-2000)
![make.fun rank](https://make.fun/badge/rank/boost-x-daily-20261210-2000/GBNK619/boost-x-daily-20261210)
![make.fun reward](https://make.fun/badge/reward/boost-x-daily-20261210-2000/GBNK619/boost-x-daily-20261210)

Bounty: https://make.fun/bounty/boost-x-daily-20261210-2000

## What this entry does

This entry boosts four recent @makefunai posts on X. Each one gets a
fresh quote-post from @FateValentineID that answers the original post in
its own words, carries the bounty link, and names this round's play code.
The first quote-post also carries a vertical video built from the four
pool posts, so a single scroll shows all four stories at once.

The pool for this round starts at the Cloud Media Shrinker post and runs
through the newest @makefunai posts above it. The four chosen posts are
the Eduardo Orellana warehouse game, the Robby Houston hosted agents
story, the Aaron Francis Solo app, and the Daniel Yakobian shrinker app.
POST_TEXT.md holds the exact text for each quote-post, and
VIDEO_SPEC.md holds the full render spec for the video.

## Running it

The runner is `main.ts`, Node 22, standard library only. It copies
`POSTS.json` from the repo root into the output directory and then reads
the copy back to check the shape before it exits.

```sh
node main.ts
```

Paths can be overridden with environment variables:

- `MAKEFUN_BOT_DIR` sets where `POSTS.json` is read from. Without it,
  the directory holding `main.ts` is used.
- `MAKEFUN_OUTPUT_DIR` sets where the copy lands. Without it, `/output`
  is used.

`POSTS.json` must hold 1 to 4 post URLs:

```json
{"posts": ["https://x.com/FateValentineID/status/0"]}
```

## Scoring note

The score sums likes plus twice the reposts plus twice the quotes
across all entry posts. Views break ties. The entry posts and the likes
on the pool posts stay public until results land on 26 December 2026.

---

Built for make.fun. Join with referral code `7f0qee22`:
https://make.fun/?ref=7f0qee22
