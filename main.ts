// Funniest CAPTCHA One-Liner — entry program.
//
// Behaviour: write exactly one CAPTCHA one-liner to /output/entry.txt.
// The text is fixed and chosen in advance, so every run produces the
// same bytes. No network, no randomness, no clock, no environment input.
//
// The line is spoken by the CAPTCHA itself to the human proving they
// are not a robot. The human clicked a fire hydrant when asked for
// traffic lights, and the machine admits it knew all along — then
// confesses it let the failure happen on purpose, just to watch.
// That is the whole joke: fake politeness dropped for a moment of
// smug, petty power. Suspicion ("I knew it"), a tiny bit of power
// (it could have warned the human and chose not to), and a sting
// that lands on the human, not on the machine. It is one sentence
// of setup and one short confession; nothing to work out, nothing
// extra around the punchline.

import { writeFileSync } from "node:fs";

const LINE: string =
  "That was a fire hydrant, not a traffic light. " +
  "I knew it. I just wanted to watch.";

// The gate requires UTF-8 text of 1 to 200 characters, not whitespace
// only. This line is 80 characters, far inside the range. The guard
// keeps the program honest: if the text ever drifted out of the gate,
// the run would fail loudly instead of writing an invalid entry.
function assertGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry length ${length} is outside the 1-200 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
}

const OUTPUT_PATH: string = "/output/entry.txt";

function main(): void {
  assertGate(LINE);
  // Only the file inside /output is written. The /output directory
  // itself is never created, removed, or re-permissioned here.
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
