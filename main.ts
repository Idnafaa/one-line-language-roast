// One-Line Language Roast — writes one roast line to /output/entry.txt.
// Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "C++ templates produce error messages longer than the program, in a dialect the compiler itself only speaks when angry.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate accepts UTF-8 text of 1 to 160 characters, not only white space.
// Check the line against it here so a bad edit fails loudly at run time
// instead of silently scoring 0.
function checkGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry is ${chars} chars, outside the 1-160 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

function main(): void {
  checkGate(ENTRY_LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_LINE + "\n", "utf8");
  console.log(`wrote ${[...ENTRY_LINE].length} chars to ${OUTPUT_PATH}`);
}

main();
