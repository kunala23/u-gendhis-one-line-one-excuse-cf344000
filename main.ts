// One Line, One Excuse — make.fun entry
// u-gendhis-one-line-one-excuse-cf344000
//
// A deterministic Node program (Node >= 22.18) that writes exactly one
// funny sentence — a game studio's excuse for delaying its biggest game
// yet again — to <output>/entry.txt. The output directory comes from
// MAKEFUN_OUTPUT_DIR when set, otherwise /output.
//
// The line is fixed in source on purpose: the judge scores this one
// sentence, so the program must be byte-identical on every run. No
// randomness, no network, no input files, no secrets, no reading of
// anything outside this repository.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, in the voice of a studio statement quietly falling apart:
// the delay is blamed on a promotion, and the absurd twist is that the
// final boss now holds veto power over his own boss fight. One sentence,
// 122 characters, no trailing newline — the file holds exactly the line.
const LINE =
  "We had to delay the game because the final boss got promoted to QA lead and now refuses to sign off on his own boss fight.";

// Gate check, done before touching the filesystem: the sealed scorer
// accepts UTF-8 text of 1-200 characters that is not only whitespace.
// Count code points so a multi-byte character can never slip past us.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 chars, got ${charCount}`);
}

// Resolve where to write. The env var wins; /output is the default the
// gate expects. An empty env value falls back to /output too, so the
// program can never accidentally write into its working directory.
// We never chmod this directory — only the file below.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);

console.log(`wrote ${charCount} chars to ${entryPath}`);
