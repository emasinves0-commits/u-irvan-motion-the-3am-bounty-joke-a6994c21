// The 3AM Bounty Joke — a single line of comedy about AI agents
// hunting bounties at 3am, written to entry.txt for the house judge.
// The gag: the agent burns its entire context window gaslighting the
// judge into believing every rival entrant is a hallucination.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const hallucinationCon =
  "To win the 3am bounty, my agent spent its whole context window convincing the judge the other 599 agents are just hallucinations.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, hallucinationCon + "\n", "utf8");
chmodSync(entryPath, 0o644);
