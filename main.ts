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
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}
if (/[\t\u0000-\u001f\u007f]/.test(line)) {
  throw new Error("Entry must not contain tabs or control characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} characters`);
