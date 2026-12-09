import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Back Monday \u2014 my phone's in a drawer, the lake is doing the talking, and honestly, it's better at it.";

// Judge calibration, in the brief's order: (1) a line a person would actually
// set as an out-of-office auto-reply; (2) warm and human on first read;
// (3) dry or silly laugh, no meanness; (4) a specific voice, not a template;
// (5) readable at a glance on a phone. Gate: 1-120 chars, one line.
if (entry.length < 1 || entry.length > 120 || entry.includes("\n") || !entry.trim()) {
  throw new Error(`entry must be one line of 1-120 chars, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
