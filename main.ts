// "Where the GPS Finally Gives Up" — one-liner entry.
// A GPS that has finally given up on its driver.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Recalculating… actually, you know what? I'm done. Good luck, you're on your own now.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.length > 200) {
    throw new Error(`entry is ${line.length} characters, over the 200-character limit`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (line.includes("  ") || line.includes("\t")) {
    throw new Error("entry must not contain double spaces or tabs");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

validate(LINE);

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

const readBack = readFileSync(outPath, "utf8");
if (readBack !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}

console.log(LINE);
