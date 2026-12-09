// Describe Your Cat in One Line — entry for
// u-jackxyz72-describe-your-cat-in-one-line-96d0b02e
// Writes one line describing the cat to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22 stdlib only.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My orange tabby Miso wakes me at 4 a.m. by sitting on my face, then spends the day guarding the armchair he stole in 2021 and murdering the same basil plant, one leaf at a time.";

// Strict validation: the gate requires UTF-8 text of 1 to 200
// characters, not only whitespace. Fail loudly, never write a bad file.
if (LINE.length === 0 || LINE.trim().length === 0) {
  console.error("error: entry line is empty or whitespace-only");
  process.exit(1);
}
if (LINE.length > 200) {
  console.error(`error: entry line is ${LINE.length} characters, over the 200 limit`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("error: entry line must be a single line");
  process.exit(1);
}
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(LINE)) {
  console.error("error: entry line contains a control character");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
const payload = LINE + "\n";
writeFileSync(outPath, payload, "utf8");
// Read back and verify byte identity before exiting: a partial,
// truncated or corrupted write must fail loudly instead of shipping
// a bad file to the gate.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(payload, "utf8"))) {
  console.error(`error: verification failed: ${outPath} does not match the entry line byte for byte`);
  process.exit(1);
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
