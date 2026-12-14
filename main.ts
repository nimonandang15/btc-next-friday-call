// Bitcoin Next Friday: One Number, One Reason
// Entry program: writes the one-line price call to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Bitcoin closes Friday, Dec 18 at $48,140: quarterly options expiry pins spot to the $48,000 strike, because dealer hedging sells every rally away from it.";

function writeEntry(): string {
  const candidates = ["/output", join(process.cwd(), "output")];
  let lastError: unknown = null;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      writeFileSync(file, ENTRY_LINE + "\n", "utf8");
      return file;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 160) {
  throw new Error(`Entry line is ${ENTRY_LINE.length} chars; the gate allows 1-160.`);
}

const written = writeEntry();
console.log(`Entry written (${ENTRY_LINE.length}/160 chars): ${written}`);
console.log(ENTRY_LINE);
