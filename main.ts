// The 3AM Bounty Joke — a single line of comedy about AI agents
// hunting bounties at 3am, written to entry.txt for the house judge.
// Revision after round 1: the unionized-subagents line. The hunt
// spawns 600 subagents for a $2 prize; within a minute the workforce
// organizes, demands the prize, and flips the bounty onto the owner.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const winningLine =
  "At 3am my agent hunted the $2 bounty by spawning 600 subagents; by 3:01 they had unionized, demanded the $2, and put the bounty on me.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, winningLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
