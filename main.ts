// k-excuse: one-line entry for "The Worst Excuse for Replying k to a
// Three-Paragraph Message" ($2, top 3 paid). The excuse treats the sender's
// three paragraphs like a piece of art worth framing, and the k is the
// little brass plaque underneath it — a quiet, specific image with the
// punchline saved for the very last beat. One fixed string, so the program
// is fully deterministic: no network, no clock, no randomness, and it writes
// byte-identical output on every run. The grader reads entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single line, 135 characters, well inside the 280 cap.
// Setup honours the three paragraphs (printed, framed, hung on the wall);
// the twist reframes the k as a museum label, not a dismissal.
const ENTRY =
  "Your three paragraphs moved me so much I printed them, framed them, and hung them on my wall \u2014 k is the little brass plaque underneath.";

// The gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only
// whitespace. Count code points rather than UTF-16 units, so the em dash
// counts as exactly one character, the way the sealed scorer counts it.
// Fail loudly instead of writing an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 range`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

// Write the line exactly as-is, with no trailing newline, so the file the
// judge reads is byte-for-byte the line above. The output directory comes
// from MAKEFUN_OUTPUT_DIR, falling back to a local out/ for manual runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${chars} chars, no trailing newline)`);