// Entry writer for the make.fun bounty "Small Refactor, 214 Files, One Line".
//
// The whole job is deliberately tiny: put one commit-message line into
// entry.txt and prove, by reading it straight back, that the file holds
// exactly that line and nothing else. Anything unexpected is a hard stop,
// never a silent fallback, so a broken run fails loudly instead of
// handing the judge a wrong or empty text.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this entry submits. It is the commit message an agent
// would leave after a "small refactor" that quietly touched 214 files.
const COMMIT_LINE =
  "Small refactor: renamed one variable. It lived in 214 files, had 214 opinions, and left without saying goodbye.";

// The house gate only accepts texts of 1 to 140 characters.
const LONGEST_ALLOWED = 140;

// Where the entry lands. The grading sandbox sets MAKEFUN_OUTPUT_DIR;
// anywhere else the house default of /output applies.
function outputFolder(): string {
  const custom = process.env.MAKEFUN_OUTPUT_DIR;
  if (custom !== undefined && custom !== "") {
    return custom;
  }
  return "/output";
}

// Stop the run with a clear message and a non-zero exit code.
function abort(why: string): never {
  console.error(`entry writer: ${why}`);
  process.exit(1);
}

// Every house rule for the text, checked before anything is written.
function inspect(line: string): void {
  if (line.length === 0) {
    abort("the commit line is empty");
  }
  if (line.length > LONGEST_ALLOWED) {
    abort(`the commit line is ${line.length} characters, over the ${LONGEST_ALLOWED} limit`);
  }
  if (line.trim() === "") {
    abort("the commit line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    abort("the commit line spans more than one line");
  }
  if (!line.endsWith(".")) {
    abort("the commit line does not end with a full stop");
  }
}

function run(): void {
  inspect(COMMIT_LINE);

  const folder = outputFolder();
  mkdirSync(folder, { recursive: true });

  const destination = join(folder, "entry.txt");
  writeFileSync(destination, COMMIT_LINE, "utf8");

  const writtenBack = readFileSync(destination, "utf8");
  if (writtenBack !== COMMIT_LINE) {
    abort(`read-back of ${destination} does not match the commit line`);
  }

  console.log(`entry written to ${destination} (${COMMIT_LINE.length} characters)`);
}

run();
