// Release Notes From Real Life — one brutally honest changelog line.
// Writes the entry to /output/entry.txt.
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v2.0.1 — Fixed: chair promoted to wardrobe after 214 days; 14 hoodies now hold the seat. Sitting deprecated.";

// The gate refuses anything outside 1..160 chars, so enforce it here too.
if (ENTRY.length < 1 || ENTRY.length > 160 || !ENTRY.trim()) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1..160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
