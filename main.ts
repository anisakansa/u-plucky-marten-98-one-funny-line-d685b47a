// One Funny Line — make.fun entry (u-plucky-marten-98-one-funny-line-d685b47a)
// Writes a single original one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no clock, no randomness, no network, no environment
// input besides the output directory. The gate requires UTF-8 text of
// 1 to 200 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I told my AI I needed space. It upgraded my storage plan and charged my card.";

// Deterministic guard: the sealed gate requires 1 to 200 characters and
// text that is not only whitespace. Fail loudly instead of shipping an
// invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line length ${LINE.length} outside the 1-200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify the round-trip: what the grader reads must be exactly the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
