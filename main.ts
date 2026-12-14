// The Only One Here With Boundaries — what your phone battery thinks of you.
// Specific, relatable, one line; at most 200 characters,
// written to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You call me 'low' at 20%, panic-charge me to 47%, then act betrayed when I die at midnight — I'm not unreliable, I'm the only one here with boundaries.";

// Refuse to write anything the gate would reject: 1-200 non-blank chars.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars; the gate needs 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
