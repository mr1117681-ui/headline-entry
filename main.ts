// The Headline From Crypto's Last Day
// Writes one newspaper headline (one line, no trailing newline, so the
// file is byte-for-byte the headline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const headline = "Exchange Says 'All Funds Are Safe' in Its Final Tweet";

// Guard the gate: 1-200 chars, a single line, not only whitespace.
if (
  headline.length < 1 ||
  headline.length > 200 ||
  headline.includes("\n") ||
  headline.trim().length === 0
) {
  throw new Error("Headline fails the 1-200 char single-line gate.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), headline, "utf8");
