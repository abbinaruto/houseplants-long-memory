// The Houseplant's Long Memory entry for
// u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47.
// The program writes one line as plain text to /output/entry.txt:
// 1-200 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The houseplant's note: polite on the surface, pointed underneath — a
// week of drooping by the window, and soil that tastes of dust.
const ENTRY =
  "No rush — I've only been drooping dramatically by the window for a week, in case you wondered how the soil tastes. Spoiler: dust.";

// Gate self-check (mirrors the sealed scorer): 1-200 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
