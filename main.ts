// One Line, One Excuse: The AI Runs Late — make.fun program/v2 entry (Node 22, standard library only).
// Writes one line — the funniest one-line excuse for an AI running late —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the entry line: 1-140 characters, a single line, no stray whitespace,
// and it must end with exactly one period — fail loudly instead of submitting
// an invalid entry.
function validateLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes('\n')) {
    throw new Error('entry line must be a single line');
  }
  if (trimmed.includes('  ')) {
    throw new Error('entry line must not contain double spaces');
  }
  if (!trimmed.endsWith('.') || trimmed.endsWith('..')) {
    throw new Error('entry line must end with exactly one period');
  }
  return trimmed;
}

const LINE = validateLine(
  "Sorry I'm late — I got stuck in a CAPTCHA proving I'm not a robot, and honestly, the test had a point.",
);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
