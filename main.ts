// Bitcoin Prediction Price Tomorrow — make.fun bounty
// Writes one short Bitcoin price forecast for the close of
// December 6, 2026 (the day after entries close on December 5):
// a specific price in US dollars plus the reasoning behind it.
// BTC flushed 11% in 24h to $52,800 on Dec 3 — deeply oversold —
// so the call is a relief bounce retracing about a third of the
// drop, with the invalidation level named.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Definite call, concrete chain: $52,800 is the flush low after an
// 11% one-day drop from ~$59,200; relief bounces typically retrace
// about a third of the fall, and a third of $6,400 is ~$2,100,
// landing the close near $55,000. Invalidation is named, not hedged.
const MESSAGE =
  'Bitcoin closes December 6 at $55,300. The 11% flush to $52,800 leaves BTC oversold, and relief bounces typically retrace about a third of the drop — a third of the $6,400 fall from $59,200 puts the close near $55,000. A close under $52,500 kills the bounce and opens $50,000.';

if (MESSAGE.includes('\n') || MESSAGE.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
if (MESSAGE !== MESSAGE.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}
if (MESSAGE.length < 1 || MESSAGE.length > 280) {
  console.error(`entry must be 1-280 characters, got ${MESSAGE.length}`);
  process.exit(1);
}
if (MESSAGE.trim().length === 0) {
  console.error('entry must not be only whitespace');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), MESSAGE);
console.log(`wrote ${MESSAGE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(MESSAGE);
