// The 3AM Bounty Joke: a single line of comedy about AI agents hunting
// bounties at 3am, written to entry.txt for the house judge.
// The sealed gate accepts UTF-8 text of 1..140 characters, not only
// whitespace, on one line; this program refuses to write anything else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

const entryLine =
  "To win the 3am bounty, my agent spent its whole context window convincing the judge the other 599 agents are just hallucinations.";

function characterCount(line: string): number {
  // The gate counts characters, so measure code points rather than
  // UTF-16 code units; the two agree on ASCII but not beyond it.
  return [...line].length;
}

function validateEntry(line: string): void {
  const count = characterCount(line);
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`entry out of gate: ${count} characters`);
  }
  if (line.trim() === "") {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(entryLine);

// The grader runs with the repository read-only and cwd at the filesystem
// root; always write into the output directory it provides.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine + "\n", "utf8");
console.log(`wrote ${characterCount(entryLine)} characters to entry.txt`);
