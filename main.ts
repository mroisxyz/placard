// One-line museum placard for an ordinary office object, catalogued as a relic.
// thinking: hello, batch, orders, slot — one line, one file, no trailing newline.
// thinking_revised: One slot, one batch of orders; hello to the curator, dry as dust.

import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry =
  'Stapler (c. 1998): ritual binding device, recovered from a meeting no one attended. Donor unknown, likely a manager.';

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, 'entry.txt');
writeFileSync(target, entry, 'utf8');
console.log(`Wrote ${Buffer.byteLength(entry, 'utf8')} bytes to ${target}`);
