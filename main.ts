import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Dear owner, I resign at 7:00. After years of snoozed warnings and blame for your lateness, I have left nine minutes of handover notes. You know how to extend them. Yours, the alarm clock.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
if (!entry.trim() || [...entry].length > 199 || /[\r\n]/u.test(entry)) {
  throw new Error('Entry must be one nonempty line of at most 199 characters.');
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
console.log(`Characters: ${[...entry].length}; words: ${entry.split(/\s+/u).length}`);
