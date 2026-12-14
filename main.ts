// The Funniest One-Line Late Excuse
// make.fun entry (Node 22, standard library only).
// The program writes one line to /output/entry.txt: a single-sentence
// excuse for being late, 1-160 characters.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Drafts considered (avoiding traffic/dog cliches and the parrot,
// elevator, toast, kitchen and GPS angles):
//   - alarm clock in couples therapy choosing silence as a boundary
//   - keys hidden in a "safe place" past-me kept secret from present-me
//   - being early yesterday and still recovering from the shock
//   - the couch accepting my surrender after I sat down to celebrate
// The couch time-portal line won: one vivid image, one beat, and it
// sounds like something you would actually confess to a boss.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Assembled from its beats: the apology, the innocent one-minute sit,
// then the punchline image that explains where the time went.
const BEATS = [
  "Sorry I'm late",
  'I sat down for one minute',
  'and fell through a time portal shaped exactly like my couch',
];

function buildExcuse(beats: string[]): string {
  const [apology, sit, portal] = beats;
  return `${apology} — ${sit} ${portal}.`;
}

function checkGate(text: string): void {
  // Competition gate: 1-160 characters, not only whitespace, one line.
  if (text.length < 1 || text.length > 160 || text.trim().length === 0) {
    throw new Error(`Excuse must be 1-160 characters, got ${text.length}.`);
  }
  if (text.includes('\n')) {
    throw new Error('Excuse must be a single line.');
  }
  // Revision after kit check: the brief asks for a single sentence, so
  // guard against a stray second full stop creeping into a beat.
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`Excuse must be one sentence, got ${sentences.length}.`);
  }
}

const excuse = buildExcuse(BEATS);
checkGate(excuse);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, excuse, 'utf8');
console.log(`Wrote ${excuse.length}-character excuse to ${target}`);
console.log(`Gate: ${excuse.length} chars, single line, within the 1-160 limit.`);
