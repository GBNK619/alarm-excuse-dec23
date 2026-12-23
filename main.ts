import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I snoozed myself at 6:00, dreamed I was a Bali rooster on paid leave, and woke at 7:42 apologising to your ceiling fan.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line.length > 160) {
  throw new Error(`Entry is ${line.length} characters; maximum is 160.`);
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be empty.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} characters`);
