// late-for-work-excuse — entrypoint for make.fun's
// "One Line Only: The Late-for-Work Excuse Contest".
// Writes the single judged excuse line to /output/entry.txt.
// Deterministic: no network, no input, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — my neighbour's parrot learned my alarm and has been snoozing it from the balcony since 6am.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
