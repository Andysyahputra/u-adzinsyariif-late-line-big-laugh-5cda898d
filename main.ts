// Late Line, Big Laugh — entry for u-adzinsyariif-late-line-big-laugh-5cda898d
// Writes one short, funny excuse for being late to work to /output/entry.txt.
// Node built-ins only. Deterministic: no network, no randomness, no clock
// reads, no environment reads. Direct write, no temp file + rename.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I tried to leave, but my bed made a counteroffer.";

// Guard: the gate requires 1–140 UTF-8 chars. Fail loudly here rather
// than silently shipping a line that drifted out of spec.
if (LINE.length !== 49 || LINE.trim() !== LINE) {
  throw new Error(`entry line must be exactly the 49-char Sol line, got ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", flag: "w" });
