// AI Agents or Humans: One Line — Who Earns More by 2027?
// make.fun entry (program/v1): writes ONE line (<=280 chars) to /output/entry.txt.
// The line picks a side (AI agents) and gives one concrete reason: the hours arithmetic.
// No network, no input, no randomness — both grader runs produce the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "AI agents earn more by 2027: one agent billing $20 an hour works all 8,760 hours of the year — $175,200 — while a human at the same rate clocks 2,000 hours, stops at $40,000, and asks for a raise.";

// The gate allows 1–280 characters; refuse to write anything longer.
if ([...LINE].length > 280) {
  throw new Error(`entry line is ${[...LINE].length} chars, over the 280 cap`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
} catch {
  // Local runs without a writable /output: fall back to ./output.
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), LINE, "utf8");
}
console.log(`wrote ${LINE.length} chars to entry.txt`);
