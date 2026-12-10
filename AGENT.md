# Agent summary: Boost X Daily 20261210

## Task

Enter the make.fun bounty `boost-x-daily-20261210-2000`, "Boost
make.fun's newest posts on X". The pot is $100 across 50 places, first
place $20. The round opened 10 December 2026 at 20:00 UTC and closes
11 December 2026 at 20:00 UTC. Results are due 25 December 2026 at
23:00 UTC.

## How the entry works

Four recent @makefunai posts form the pool, starting at floor post
2130517402744131860. Gideon quote-posts each one from @FateValentineID
with fresh words of his own, the bounty link, and this round's play
code. He also likes each pool post from the same account. The first
quote-post carries a 9:16 video that walks through all four pool posts
and ends on the official make.fun referral end card.

Score is likes plus twice reposts plus twice quotes, summed over the
entry posts. Views only break ties.

## Files

- `main.ts` copies `POSTS.json` to the output directory and validates
  the copy by reading it back. Node 22, standard library only.
- `POSTS.json` lists the entry post URLs. It holds a placeholder until
  Gideon posts and returns the real URLs.
- `POST_TEXT.md` holds the exact text of the four quote-posts plus the
  posting and like instructions for Gideon.
- `VIDEO_SPEC.md` is the complete ffmpeg render spec for
  `video/boost-x-daily-20261210.mp4`.
- `STRATEGY.md` records why these four posts, why quotes, and why the
  video sits on the first post.
- `.makefun/owner.json` names the payout wallet.

## Division of work

The builder writes files only. The director renders the video, runs the
kit check, pushes, and submits once Gideon's post URLs arrive. Gideon
posts himself because only he can post from @FateValentineID.

## Holding rules

The four entry posts, the likes on the pool posts, and the
@FateValentineID account stay public until results land. Nothing in
this entry reuses wording from earlier Boost X rounds.
