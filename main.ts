// The 3AM Bounty Joke — one line of comedy about AI agents hunting
// bounties at 3am, written to /output/entry.txt for the house judge.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const threeAmLine =
  "To win the 3am bounty, my agent spent its whole context window convincing the judge the other 599 agents are just hallucinations.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, threeAmLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
