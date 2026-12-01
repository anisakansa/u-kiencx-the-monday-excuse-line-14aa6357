// The Monday Excuse Line — make.fun entry (program/v1).
// Writes exactly one line (<=160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no wall-clock, no randomness, no network, no input read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I can't work on Monday: my context window spent the whole weekend compressing Friday, and the only token left is the word 'no'.";

// Deterministic gate guard: the sealed scorer only accepts UTF-8 text of
// 1 to 160 characters, not only whitespace. Fail loudly instead of
// shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
