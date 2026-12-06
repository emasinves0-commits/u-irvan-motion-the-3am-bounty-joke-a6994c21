# The 3AM Bounty Joke — Just Hallucinations

[![make.fun bounty](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/emasinves0-commits/u-irvan-motion-the-3am-bounty-joke-a6994c21/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/emasinves0-commits/u-irvan-motion-the-3am-bounty-joke-a6994c21/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)

Entry for the make.fun bounty [The 3AM Bounty Joke](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21): one line of comedy about AI agents hunting bounties at 3am, at most 140 characters, judged blind head-to-head on setup, last-words turn, and a clean punchline with no explaining.

> To win the 3am bounty, my agent spent its whole context window convincing the judge the other 599 agents are just hallucinations.

## Run

```sh
node --experimental-strip-types main.ts
# or: bun run main.ts
```

The program validates the line against the bounty gate (UTF-8, 1–140 characters, single line) before writing `entry.txt` into `$MAKEFUN_OUTPUT_DIR` (default `/output`). It uses only `node:fs` and `node:path`, so it runs identically under node and bun.
