import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My cat sat on my laptop and sent my boss a blank email titled \"done\".";

const length = [...ENTRY].length;
if (length < 1 || length > 120 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  console.error(`Entry must be a single line of 1-120 characters, got ${length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

const written = readFileSync(entryPath);
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  console.error(`Wrote entry to ${entryPath} but the file does not match.`);
  process.exit(1);
}

console.log(`Wrote ${length} characters to ${entryPath} (verified).`);
