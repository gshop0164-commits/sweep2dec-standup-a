// Standup Alibi Sprint, variant A — entry program. Node 22, standard library only.
//
// The joke: the bed is treated as an employee with labour rights. The
// narrator woke up on time, so the usual "overslept" excuse is off the
// table — instead the bed itself filed a formal HR complaint, and the
// narrator is "legally not allowed to leave" until the paperwork clears.
// The twist turns a bedroom object into a bureaucracy: the excuse is not
// that the sleeper failed, but that the furniture unionised against them
// through official channels. It is concrete (a complaint, paperwork),
// unexpected (HR, in a bedroom), and it lands in one breath — the payoff
// is the final clause, "until the paperwork clears".
//
// The program writes that one line to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set (handy for a
// local run). It refuses to emit anything the gate would reject: blank
// text, more than a single line, or anything over 180 characters.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry itself: on time, but held hostage by the bed's HR complaint.
const ALIBI_LINE =
  "I woke up on time, but my bed filed a formal complaint with HR, and I'm legally not allowed to leave until the paperwork clears.";

function reject(reason: string): never {
  throw new Error(reason);
}

// The gate runs before any write, so a bad line fails loudly here instead
// of silently reaching the grader as a broken entry.
const glyphs = [...ALIBI_LINE];
if (glyphs.length < 1 || glyphs.length > 180) {
  reject(`alibi is ${glyphs.length} characters, must be 1-180`);
}
if (ALIBI_LINE.trim() === '' || ALIBI_LINE.includes('\n')) {
  reject('alibi must be a single non-blank line');
}
// The gate counts every character, so a padded line would hand the judge
// whitespace as part of the entry: refuse leading or trailing padding.
if (ALIBI_LINE !== ALIBI_LINE.trim()) {
  reject('alibi must not start or end with whitespace');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(target, ALIBI_LINE, 'utf8');

// Verify the round trip: read the file back and demand it hold exactly
// the line the gate just approved. A stray newline or a partial write
// would otherwise hand the grader a different entry from the checked one.
const roundTrip = readFileSync(target, 'utf8');
if (roundTrip !== ALIBI_LINE) {
  reject('round-trip check failed: entry.txt does not match the checked line');
}

console.log(`wrote ${target} (${glyphs.length} characters)`);
