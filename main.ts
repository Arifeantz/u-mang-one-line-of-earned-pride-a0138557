// One Line of Earned Pride — make.fun bounty
// u-mang-one-line-of-earned-pride-a0138557
//
// Writes one line of text — a quiet, earned moment of pride for a real
// person in a concrete scene — to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). The judge reads that file.
//
// The line:
//   Eighty-two-year-old Rosa threaded the needle on her third try,
//   stitched her grandson's name into his school bag, and held it up to
//   the window light like a flag.
//
// Revision history:
//   Revision 1 — first draft: the line, a 1–240 character guard, and the
//     write to entry.txt with no trailing newline.
//   Revision 2 — added the single-line guard: the bounty requires one
//     line, so any newline or carriage return in the text is rejected
//     before writing, and the run now echoes the line it wrote.
//   Revision 3 — added a read-back check: after writing, the file is
//     read again and re-guarded, so a truncated or altered write fails
//     loudly instead of shipping a bad entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Eighty-two-year-old Rosa threaded the needle on her third try, stitched her grandson's name into his school bag, and held it up to the window light like a flag.";

// The bounty gates the line at 1–240 characters of real, non-blank text,
// counted in characters (not bytes) and valid UTF-8 throughout.
function guardLine(line: string): void {
  const chars = [...line].length; // code points, so multi-byte text counts fairly
  if (chars < 1 || chars > 240) {
    throw new Error(`entry line must be 1-240 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry line is not valid UTF-8 text");
  }
}

guardLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
// Write the line exactly as-is — no trailing newline — so the file holds
// precisely the characters the bounty gates on.
writeFileSync(outPath, LINE, "utf8");
// Read back what was written and guard it again: the file the judge
// reads must be exactly the line, nothing more.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line after writing");
}
guardLine(written);
console.log(`wrote ${[...LINE].length} characters to ${outPath}`);
console.log(LINE);
