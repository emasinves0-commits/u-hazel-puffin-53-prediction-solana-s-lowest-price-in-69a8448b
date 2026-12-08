// Prediction: Solana's Lowest Price in the Next 24 Hours — entry program
// for the make.fun bounty of the same name. Writes one single-line SOL
// lowest-price call for the next 24 hours to entry.txt in the output
// directory.
//
// The call, in one breath: SOL printed a fresh intraday low of $58.58 on
// 8 Dec 2026 (Binance SOL/USDT, 15:26 UTC, trading at $58.75), cracking
// the $58.68 shelf that had held the prior session, after two rejections
// at $62.23. With $60 already lost and the 7 Dec low at $58.94, the next
// dated magnet below is the 6 Dec low at $56.49 — and the stops of every
// long who defended that low sit just beneath it. A shelf crack into a
// dated low does not stop politely at the print: it hunts the stop
// cluster underneath. The call prices that hunt at $0.35 through the low.
// Derivation check: $56.49 - $0.35 = $56.14. The level stays well above
// the 5 Dec wick at $53.02, so it is a hunt through one dated low, not a
// fantasy flush. A reclaim and hold above $58.58 would prove the call
// wrong.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "SOL bottoms at $56.14 — $58.58 shelf crack hunts the stop cluster " +
  "beneath Dec 6 $56.49 low.";

// The bounty format is exactly one line of at most 120 characters with a
// cent-specific price; refuse anything else here so a bad forecast fails
// locally, not at grading.
const length = [...forecast].length;
if (
  length === 0 ||
  length > 120 ||
  forecast.includes("\n") ||
  !/\$\d+\.\d{2}/.test(forecast)
) {
  throw new Error(`invalid forecast: ${length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast, "utf8");
