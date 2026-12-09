import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Gone till Monday \u2014 my phone's in a drawer, the lake is doing the talking, and honestly, it's better at it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
