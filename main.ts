import { writeFileSync } from "node:fs";
import { join } from "node:path";

// The 2027 Chaos Forecast Open: write one line of at most 140 characters
// forecasting how chaotic the 2027 economic crisis will be — a concrete
// scene, a number, and a thing a person would say out loud.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space.

const line =
  '2027: the card declines a third time at $6.18 for milk and eggs; the line goes quiet, and the cashier whispers, "Try again, honey."';

// Fail loudly rather than write an entry the gate would refuse: the text
// must be 1 to 140 characters, not only white space, on a single line, and
// carry the three things the task asks for — the year, a figure, and a
// spoken line in quotes.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (!text.includes("2027")) {
    throw new Error("entry must forecast the 2027 crisis");
  }
  if (!/\$\d/.test(text)) {
    throw new Error("entry must carry a concrete figure");
  }
  if (!/"[^"]+"/.test(text)) {
    throw new Error("entry must carry a thing a person says out loud");
  }
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${[...line].length} characters)`);
