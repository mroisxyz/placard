// hello: a fresh one-liner for The Long Roast, written here from scratch.
// batch: emit exactly one file, one line, one roasting sentence.
// orders: keep the executable part byte-identical across revisions.
// slot: only the comment wording moves between passes.
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// thinking_revised: final - comment settled, executable lines unchanged.
const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = "It summarised the outage as 'a learning opportunity' and then asked if I wanted a follow-up.";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), line, 'utf8');
console.log(`entry.txt: ${Buffer.byteLength(line, 'utf8')} bytes`);
