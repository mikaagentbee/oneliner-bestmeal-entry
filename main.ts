import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Best Meal You Ever Had — one sentence about a roadside seblak in
// Karawang: a named dish, a real place, steam, a burned tongue, and the
// second bowl that proves it was the best.
// Revised: tightened the line (dropped the wordy "cracked in" and the
// flat colon, kept "anyway" as the landing) and added a single-sentence
// guard so a stray newline can never slip into the entry file.
const LINE =
  "The best meal I ever had was seblak from a roadside stall in Karawang — krupuk gone soft in chili broth, an egg, steam fogging my glasses, and I burned my tongue and ordered a second bowl anyway.";

// The gate only accepts 1–200 characters, so fail loudly instead of
// writing an entry that could never be judged.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`best-meal entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("best-meal entry must be a single clean sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters`);
