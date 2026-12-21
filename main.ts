// One Line From a Houseplant That Has Given Up — make.fun bounty entry (115/160 chars)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "Day 19, Kevin: fake fern watered twice. I told the spider you rehearse apologies at 2:47 a.m. She's spelling yours.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
