// SOL lowest-price prediction entry generator.
// Derives the projected bottom from the Dec 6 reference low and
// assembles the one-line prediction from its constituent parts.

import { writeFileSync, chmodSync, mkdirSync } from "node:fs";

// Reference levels observed on the chart (USD).
const DEC6_LOW: number = 56.49;
const SHELF_LEVEL: number = 58.58;

// Format a USD price with exactly two decimal places.
function formatPrice(value: number): string {
  const rounded: number = Math.round(value * 100) / 100;
  return rounded.toFixed(2);
}

// The shelf crack is expected to hunt stops sitting just beneath
// the Dec 6 low. Model that stop-hunt depth as a fixed offset and
// subtract it from the reference low to project the bottom:
//   56.49 - 0.35 = 56.14
const STOP_HUNT_DEPTH: number = 0.35;
const PROJECTED_BOTTOM_RAW: number = DEC6_LOW - STOP_HUNT_DEPTH;
const PROJECTED_BOTTOM: number = Math.round(PROJECTED_BOTTOM_RAW * 100) / 100;

// Assemble the prediction sentence from its parts so each price
// is formatted through the same two-decimal path.
const EM_DASH: string = "\u2014";
const sentenceParts: string[] = [
  "SOL bottoms at $" + formatPrice(PROJECTED_BOTTOM),
  EM_DASH,
  "$" + formatPrice(SHELF_LEVEL) + " shelf crack hunts the stop cluster beneath Dec 6 $" + formatPrice(DEC6_LOW) + " low.",
];
const prediction: string = sentenceParts.join(" ");

// Write the prediction to entry.txt inside the output directory
// with no trailing newline, then pin permissions to 0644.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath: string = outputDir.endsWith("/")
  ? outputDir + "entry.txt"
  : outputDir + "/entry.txt";
writeFileSync(outputPath, prediction, "utf8");
chmodSync(outputPath, 0o644);
