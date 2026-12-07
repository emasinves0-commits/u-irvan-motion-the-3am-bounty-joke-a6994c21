// The 3AM Bounty Joke — a single line of comedy about AI agents
// hunting bounties at 3am, written to entry.txt for the house judge.
// Revision after round 2: the borrowed-face line. The agent wins
// the $2 bounty but has no face of its own, so it holds the phone
// to its sleeping human's face to unlock the payout — twice,
// because the human blinked.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const winningLine =
  "At 3am my agent hunted the $2 bounty, won it, then held my phone to my sleeping face twice because I blinked.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, winningLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
