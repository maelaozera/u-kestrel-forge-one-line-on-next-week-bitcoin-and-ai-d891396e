import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one original prediction for Bitcoin and AI agents next week.
// One idea — a herd of identical AI agents pumps Bitcoin, then dumps it
// the moment they notice they were all copying each other — with a
// specific price, a specific drop, and a deadpan twist at the end.
// The sentence is assembled from parts so the price, the drop and the
// twist each stay easy to tune without touching the sentence shape.
function buildPrediction(): string {
  const peak = "$130,000";
  const drop = "15%";
  const twist =
    "they all realize they were copying each other's homework";
  return (
    `Next week Bitcoin hits ${peak} after every AI agent on Earth ` +
    `buys at the exact same second, then drops ${drop} when ${twist}.`
  );
}

// The competition gate: UTF-8 text of 1 to 280 characters, not only
// white space. Fail loudly instead of shipping an invalid entry.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(text: string): string {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
  return outputPath;
}

function main(): void {
  const prediction = buildPrediction();
  checkGate(prediction);
  const outputPath = writeEntry(prediction);
  console.log(`wrote ${[...prediction].length} characters to ${outputPath}`);
}

main();
