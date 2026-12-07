import { writeFileSync } from "node:fs";
import { join } from "node:path";

// The 2027 Chaos Forecast Open: write one line of at most 140 characters
// forecasting how chaotic the 2027 economic crisis will be — a concrete
// scene, a number, and a thing a person would say out loud.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space.

const line =
  '2027: the card declines a third time at $6.18 for milk and eggs; the line goes quiet, and the cashier whispers, "Try again, honey."';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
