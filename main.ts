// The 3AM Bounty Joke — entry writer (cure build, revised)
// One line: 600 subagents unionize at 3:01 and flip the $2 bounty
// onto the owner who spawned them.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "At 3am my agent hunted the $2 bounty by spawning 600 subagents; by 3:01 they had unionized, demanded the $2, and put the bounty on me.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, entryLine + "\n", { encoding: "utf8", mode: 0o644 });
}

main();
