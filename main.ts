// Entry for make.fun's "One Sentence, One Unpopular Truth" bounty
// (u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e), Node 22,
// standard library only.
//
// The task: one sentence, and only one — a brutally honest, slightly
// unpopular truth about everyday life, work or the internet that people
// quietly agree with. No essays, no lists, no second thoughts. The judge
// compares entries two at a time on how honest, how recognisable and how
// well said the truth is.
//
// The line below picks the most universal office truth there is: the
// "urgent" email. It reframes urgency as someone else's poor planning in
// a costume — a red exclamation mark — which is both funny and, for
// anyone who has ever worked in an office, instantly recognisable. One
// sentence, one sting, no hedging.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 200 characters, not only whitespace,
// one line) and the brief's own rule (exactly one sentence). Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The truth itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the truth.
const TRUTH =
  "Most 'urgent' emails are just someone else's poor planning wearing a red exclamation mark.";

const MAX_CHARS = 200;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** How many sentences the text holds (a sentence ends on . ! or ?). */
function sentenceCount(text: string): number {
  return text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
}

const problems: string[] = [];
if (TRUTH.trim().length === 0) problems.push('empty: the line is only whitespace');
if (TRUTH.length > MAX_CHARS) {
  problems.push(`too long: the line is ${TRUTH.length} chars (max ${MAX_CHARS})`);
}
if (TRUTH.includes('\n')) problems.push('not one line: the line contains a newline');
if (sentenceCount(TRUTH) !== 1) {
  problems.push(`wrong shape: the line holds ${sentenceCount(TRUTH)} sentences, not one`);
}
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TRUTH + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${TRUTH.length} chars, one sentence)`);
