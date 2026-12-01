// The Useless Invention Pitch Tank — v3 entry program.
// Writes one pitch line to /output/entry.txt (or $OUTPUT_PATH when set).
// The pitch: a trash can that empties itself onto your floor, sweeps the
// rubbish back in, and tips it out again — the bin stays empty forever.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "The Self-Emptying Trash Can: tips your rubbish onto the floor, sweeps it back in, then tips it out again — your bin is always empty, and your floor is always full.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate: the scorer only accepts UTF-8 text of 1-200 characters, one line.
// Fail loudly here instead of shipping an entry the gate lists with 0.
if (PITCH.length < 1 || PITCH.length > 200) {
  throw new Error(`pitch is ${PITCH.length} chars; the gate wants 1-200`);
}
if (PITCH.includes("\n")) {
  throw new Error("pitch must be a single line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PITCH, "utf8");
