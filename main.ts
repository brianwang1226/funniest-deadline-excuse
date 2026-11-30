// The Funniest Deadline Excuse — make.fun entry.
// One line, at most 120 characters: the funniest excuse a human gives for
// missing a deadline. Deterministic, stdlib only, no network,
// no reads outside this file.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: first-person, spoken out loud. Beat 1: the cat sat on
// the laptop. Beat 2: it sent the boss a blank email titled 'done' —
// the twist lands on the quoted word, no explanation after it.
const ENTRY =
  "My cat sat on my laptop and sent my boss a blank email titled 'done'.";

// Kit gate (competition.yaml): UTF-8 text, 1-120 characters, not only
// whitespace. Anything outside the gate fails here, loudly, before a
// single byte is written. No trailing newline is appended.
const chars = [...ENTRY];
const blank = ENTRY.trim() === "";
// One-line competition: the entry must not contain a newline anywhere.
const singleLine = !ENTRY.includes("\n");
if (chars.length < 1 || chars.length > 120 || blank || !singleLine) {
  console.error(
    `entry rejected by local gate: ${chars.length} chars ` +
      `(must be 1-120 chars, non-blank, single line).`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and compare byte for byte: a partial or empty write must fail
// loudly rather than hand the judge a truncated line.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  console.error(
    `entry mismatch after write: wrote ${JSON.stringify(ENTRY)} ` +
      `but read back ${JSON.stringify(back)}.`,
  );
  process.exit(1);
}

console.log(`wrote ${chars.length} characters to ${outPath} (verified)`);
