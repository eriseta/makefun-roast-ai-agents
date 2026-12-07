// My entry for the make.fun bounty "Best One-Line Roast of AI Agents"
// (u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f).
//
// The whole deliverable is a single roast line. This little program simply
// drops that line into entry.txt inside the output directory — the grader
// points MAKEFUN_OUTPUT_DIR at its own folder, and /output is the fallback
// when the variable is unset. Plain Node standard library, nothing else.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

// The roast itself, kept in two pieces so the source stays easy to eyeball;
// joined together they form the exact one-liner that gets submitted.
const roast =
  'Every AI agent is just a chatbot in a trench coat of API calls, ' +
  'promising autonomy and delivering a very confident to-do list.';

writeFileSync(join(outputDir, 'entry.txt'), roast, 'utf8');
console.log(`Entry written: ${roast.length} characters of roast.`);
