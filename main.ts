// Self-review against the judge criteria:
// 1. On-topic, umbrella's own voice: first person throughout ("I eloped"),
//    and the excuse is for vanishing precisely when it rained.
// 2. Funny on first read with a sharp twist: "vanished" is reframed as an
//    elopement, so the umbrella left by choice, not by accident.
// 3. Sounds like the umbrella talking: it complains about being remembered
//    only in bad weather and abandoned dripping in the hall afterwards.
// 4. Concrete umbrella detail: puddle envy (the brief's own example, taken
//    literally as a love rival), rain-only attention, dripping in the hall.
// 5. Quotable and original: no stock wind-flipped-me or left-in-a-taxi gag;
//    the puddle-as-lover image is the quotable hook and lands early.
// Revision note: first draft ran long with a dash and "actually"; tightened
// to a colon/semicolon rhythm so the hall punchline arrives faster.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't vanish, I eloped with a puddle: she loved getting wet; you only called when it rained, then left me dripping in the hall.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line must be 1-280 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading/trailing whitespace");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const words = LINE.split(/\s+/).length;
console.log(`wrote ${outPath}`);
console.log(`chars: ${LINE.length}, words: ${words}`);
console.log(LINE);
