import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const line =
  "Restart required. I watched you fix the last 3 bank details, payroll for 47 people hit 96%, and the deadline fell to 13 minutes — so naturally, I chose now, before anyone gets paid.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
