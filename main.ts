// Bitcoin Prediction Price Tomorrow — make.fun bounty entry.
// Writes one short BTC forecast for the Sunday 6 Dec close to /output/entry.txt.
//
// Grounding at build time (2026-12-03 ~14:34-14:36 UTC):
// Finnhub BTC/USDT $53,373.75 (-10.52% day, low $50,855; Dec 2 close
// $58,934.83, Dec 1 close $59,696.32) and CoinGecko $53,453 (-10.02% 24h).
// Spot ETFs: 10th straight outflow session, ~$4.18B over the run.
// Chain: shelf break + persistent outflows -> flush to ~$51k -> short-cover
// bounce capped by $55-56k supply -> $54,800 Sunday close. A daily close
// back above $59k invalidates; $50k is the floor.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC $54,800 at the Sunday 6 Dec close. Dec 3 flushed 10% to ~$51k, breaking the $59-60k shelf as spot ETFs logged a 10th outflow day (-$4.18B run); a short-cover bounce should stall under $55-56k supply. Wrong if BTC reclaims $59k on a daily close; $50k is the floor.";

const chars = [...entry].length;
if (chars < 1 || chars > 280 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
