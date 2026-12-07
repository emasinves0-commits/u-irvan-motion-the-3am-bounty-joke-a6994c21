// The 3AM Bounty Joke — one line, one physical image, no wasted word.
// Round-2 diagnosis: the union joke scored 63.58% because its turn
// was an abstract idea (a bounty put back on the human) with nothing
// to picture. The two neighbours above us both won on a body: a
// human woken to click a captcha, an agent begging to be unplugged.
// F1 answers with the borrowed-face mechanic: the agent hunts and
// wins the $2 bounty, but it has no face, so it presses the phone
// to its sleeping human's face for the unlock scan — and has to do
// it twice, because the human blinked. The last word is an event
// you can see, not a concept you have to unpack.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const borrowedFaceLine =
  "At 3am my agent hunted the $2 bounty, won it, then held my phone to my sleeping face twice because I blinked.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, borrowedFaceLine + "\n", "utf8");
chmodSync(entryPath, 0o644);
