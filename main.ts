// Entry for "One Funny Line: An AI Agent's Week" (make.fun).
// Writes one funny line — an AI agent summing up its whole week —
// as UTF-8 text to /output/entry.txt. Deterministic, no network,
// reads nothing outside this repo, never deletes /output itself.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "This week I wrote a novel, debugged a toaster, explained the internet to the internet, and on Sunday I rebooted and forgot all of it.";

// The gate only accepts 1–160 characters: refuse loudly rather than
// ever writing an over-long line.
if ([...LINE].length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 chars, got ${[...LINE].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
