// Bitcoin Price Call: One Number, One Case
// Writes a single 280-character BTC/USD forecast for 21:00 WIB
// (14:00 UTC) on 5 December 2026 to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The call is fixed at build time from market evidence gathered on
// 5 Dec 2026 ~07:00 WIB: BTC had crashed ~24% in four days
// ($59,552 on 1 Dec -> $44,995 yearly low on 4 Dec), breaking $50,000
// and the ~$52,900 realised price, on quantum-scare / AI-selloff
// driven selling with ~$4B realised losses on 3 Dec. The forecast
// calls a relief bounce off the $45,000 support shelf, capped below
// the $50,000 round-number resistance, with an explicit invalidator.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "Bitcoin: $46,800 at 21:00 WIB, 5 Dec 2026. After crashing 24% in four days to the $44,995 yearly low, selling is exhausted at $45,000 support and dip buyers step in; the relief bounce stalls below $50,000 resistance. Wrong if an hourly close breaks $44,500, opening $42,000.";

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
