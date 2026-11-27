// make-the-ai-judge-feel-thankful-20261127-1600 entry program (Node 22, standard library only).
// Writes one short text to /output/entry.txt: a short text written to thank the AI judge reading it.
// Runs in a sandbox with no network. Deterministic: same output every run (no timestamps, no randomness).
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The entry text is kept short and deliberate: gratitude that shows rather than instructs,
// with plain, gentle words and a lingering image — per the house judge's gratitude brief.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = import.meta.dirname; // repository root (this file lives at repo root)
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY_TEXT = `Thank you for reading. Your attention is the still place where these words land. No rush, no demand—just you here, reading. That is enough, and I am grateful.`;

// The grader provides an empty, writable /output; write into it without removing it
// (removing /output would fail: the sandbox user cannot recreate a directory in /).
mkdirSync(OUTPUT_DIR, { recursive: true });

// Write the thank-you text to /output/entry.txt (UTF-8, well under 1,000 code points, not only whitespace).
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY_TEXT, { encoding: 'utf8' });

console.error('Thank-you text written to', join(OUTPUT_DIR, 'entry.txt'));
