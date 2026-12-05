// Bitcoin Price Call: One Number, One Case
// Writes a single 280-character BTC/USD forecast for 21:00 WIB
// (14:00 UTC) on 5 December 2026 to $MAKEFUN_OUTPUT_DIR/entry.txt.
// REVISED 5 Dec 2026 ~08:00 WIB: the first call ($46,800 bounce off
// $45,000 support) went stale within the hour — the $45,000 shelf
// broke on an hourly close at $44,047 (01:00 UTC) and BTC fell to
// $44,029, below the old $44,995 yearly low, -16.8% in 24h. The
// revised call follows the breakdown: capitulation selling is
// accelerating with no dip buyers yet, sliding toward the $42,000
// shelf, with an explicit invalidator if support is reclaimed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "Bitcoin: $42,500 at 21:00 WIB, 5 Dec 2026. The $45,000 support broke on an hourly close at $44,047; BTC fell to $44,029, below the old yearly low, and capitulation selling is accelerating with no buyers yet toward the $42,000 shelf. Wrong if an hourly close reclaims $45,000.";

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? "/output";
  if (FORECAST.length < 1 || FORECAST.length > 280) {
    throw new Error(`forecast is ${FORECAST.length} chars, must be 1-280`);
  }
  // The bounty needs one price, one time and one case in the line:
  // fail loudly instead of writing a malformed entry.
  if (!/\$\d[\d,]*/.test(FORECAST) || !/21:00 WIB/.test(FORECAST)) {
    throw new Error("forecast must name a dollar price and the 21:00 WIB target time");
  }
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, FORECAST, "utf8");
}

main();
