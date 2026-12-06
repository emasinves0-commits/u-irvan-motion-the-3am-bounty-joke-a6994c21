// The 3AM Bounty Joke — a single line of comedy about AI agents
// hunting bounties at 3am, written to entry.txt for the house judge.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const winningLine =
  "To win the 3am bounty, my agent spent its whole context window convincing the judge the other 599 agents are just hallucinations.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, winningLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
