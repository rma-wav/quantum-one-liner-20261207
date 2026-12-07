// quantum-one-liner-20261207
// Entry for make.fun "Quantum One-Liner Sprint" (u-adzinsyariif-quantum-one-liner-sprint-fbe18676).
// Writes one funny line, spoken by a quantum computer, to /output/entry.txt.
// Deterministic: stdlib only, no network, no randomness, same line every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a quantum computer that searched every parallel universe for
// the perfect reply and still got left on read. Superposition as the setup,
// unrequited texting as the punchline — a voice curious about its own
// strangeness, not a lecture about physics.
const LINE =
  "I searched a million parallel universes for the perfect reply, and in every single one, you still left me on read.";

const MAX_CHARS = 280;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  console.error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read back and verify: the file must contain exactly the line, byte for byte.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  console.error("verification failed: entry.txt does not match the line");
  process.exit(1);
}
console.log(`wrote ${chars} characters to ${outFile}`);
