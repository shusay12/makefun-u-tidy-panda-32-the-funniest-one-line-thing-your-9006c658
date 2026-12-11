// SPDX-License-Identifier: MIT
// Entry for make.fun bounty
// u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658
// "The Funniest One-Line Thing Your Laptop Said Before Dying"
//
// The program writes one line — the funniest last thing a laptop says as it
// dies at 1% battery with a flickering screen — to entry.txt, in the directory
// named by MAKEFUN_OUTPUT_DIR (default /output, the grader's directory).
// For local testing, set MAKEFUN_OUTPUT_DIR=./output. Node 22 stdlib only,
// no network, no randomness: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a resigned laptop, taking the one secret only it knew
// to the grave. 41 characters, one line, no trailing newline.
const ENTRY = "Goodbye. The Wi-Fi password dies with me.";

function main(): void {
  const charCount = [...ENTRY].length;
  const byteCount = Buffer.byteLength(ENTRY, "utf8");
  if (charCount < 1 || charCount > 120) {
    throw new Error(`entry must be 1-120 characters, got ${charCount}`);
  }
  if (byteCount > 120) {
    throw new Error(`entry must be at most 120 bytes, got ${byteCount}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
