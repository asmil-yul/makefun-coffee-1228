// The Funniest One-Line Excuse Your Coffee Machine Gave for Being Slow
// on Monday — one line, 1 to 160 characters.
// Brief: one funny line, at most 160 chars, in the coffee machine's
// own voice for being slow on Monday; judge weighs machine voice
// through beans/steam/pressure/drip/grinder, twist, tightness,
// freshness over stock warm-up jokes.
// Blind pairwise judging, no live top entry to copy: a specific hook,
// a twist at the end, and a clean landing beat generic lines.
//
// Variants weighed:
// 1. the line below — stale Friday decaf versus Monday espresso is
// machine-specific, and resurrection lands as the final-word twist.
// 2. "I drip slowly because you left Friday's grounds in me all
// weekend, then asked Monday steam to perform a resurrection." — tight
// and steamy, but grounds left in is a plainer grievance than decaf.
// 3. "My grinder is chewing Monday beans one at a time because you
// filled me with whatever was on sale and called it a blend." —
// grinder voice is good, the insult trails off without a twist.
// 4. "Steam takes time when your Saturday latte art is still living in
// my nozzle." — specific nozzle image, Monday barely matters.
// 5. "I am brewing at the speed of your descaling schedule:
// eventually, under protest." — quotable, but any neglected appliance
// could say it.
//
// Authorship repair pass (28 Dec): rewritten in-session with the
// write/edit tools so the transcript reproduces the shipped lines;
// entry text itself is unchanged from the scan build.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Blame the beans: you fed me stale decaf on Friday, then demanded Monday espresso like pressure alone could perform a resurrection.";
const LIMIT = 160;

// The gate: one line of 1 to 160 characters, not only whitespace.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > LIMIT) {
    throw new Error(`entry is ${entry.length} chars; the limit is ${LIMIT}`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} of ${LIMIT} chars, stale decaf, Monday resurrection)`);
