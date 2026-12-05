// Indonesia in One Line — entry for u-rainaaprilia-indonesia-in-one-line-13ce195d.
// One line, at most 280 characters, promoting Indonesia to the world.
// The program's only job is to write that line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set), exactly as written below.
// No network, no files read at run time besides this source, so two runs
// always produce the same file byte for byte.
//
// Node 22, standard library only. Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line: a single concrete image — sunrise on the rim of Mount Bromo —
// with the call to book the ticket built into its ending.
const LINE =
  'Stand at sunrise on Mount Bromo\u2019s rim as light spills across a sea of sand and the volcano breathes smoke beneath you \u2014 book the ticket, the volcano is already awake.';

function checkGate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry line is ${length} characters, outside the 1-280 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error('entry line is only white space');
  }
}

function main(): void {
  checkGate(LINE);
  const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(target, { recursive: true });
  const path = join(target, 'entry.txt');
  writeFileSync(path, LINE, 'utf8');
  console.log(`wrote ${path} (${[...LINE].length} characters)`);
}

main();
