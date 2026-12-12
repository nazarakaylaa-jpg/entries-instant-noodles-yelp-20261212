import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  '★★☆☆☆ He tore me open with his teeth at 2:13 a.m., spilled half my seasoning, ate me crunchy at 90 seconds, then whispered "last time" to a cupboard holding eleven of my brothers.';

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`characters: ${[...entry].length}`);
