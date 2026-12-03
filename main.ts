// One Line Only: Your Cat's Honest Review of You — make.fun bounty
// u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
//
// Writes a single funny line — the honest review a cat would give its
// human — to /output/entry.txt (1-120 chars, UTF-8, one line) and prints
// exactly that line to stdout, nothing else.
//
// The hook: the cat grades its human like a disappointed employer doing a
// performance review — gone all day "for my salmon" (the human's job
// reframed as the cat's food run), zero nap maintenance, and the deadpan
// verdict "Acceptable slave, 3 stars." The laugh lands in the last three
// words: the cat is the boss, the human is the staff, and 3 stars is
// generous.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Gone 8 hours a day for my salmon, yet still zero nap maintenance. Acceptable slave, 3 stars.";

// Gate guard: the competition accepts a single line of 1-120 chars.
// Reject anything outside that range, or anything that is not exactly
// one line, instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`Entry line must be 1-120 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry line must be exactly one line (no line breaks)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
