// Small Refactor, 214 Files, One Line — make.fun bounty
// u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7
// One line of comedy: the funniest commit message an AI agent could write
// after its "small refactor" quietly touched 214 files.
// Gate (competition.yaml): /output/entry.txt must be 1-140 UTF-8 characters,
// not only white space.
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Small refactor: renamed one variable. It lived in 214 files, had 214 opinions, and left without saying goodbye.";

// Gate from the competition: 1-140 characters. Guard keeps a safety margin
// under the cap.
const MAX_CHARS = 135;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The line must read as one complete sentence, so a truncated or malformed
  // copy fails loudly instead of reaching the judge.
  if (!line.endsWith(".")) {
    throw new Error("line must end on a complete sentence");
  }
  // Anchor check: the joke only works if all three of its load-bearing
  // elements survive — the rename, the 214 files, and the deadpan sign-off.
  // A copy that drops any of them is not the entry, so fail loudly.
  for (const anchor of ["Small refactor", "214 files", "without saying goodbye"]) {
    if (!line.includes(anchor)) {
      throw new Error(`line lost a required element: ${anchor}`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // Read back what was written: a partial or mangled write must fail loudly
  // here instead of shipping a bad entry.txt to the judge.
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
}

main();
