// Entry for "Midnight Red Build": flaky test, ninth time, self-promotion.
// Writes the one-liner to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'The build is still red because the flaky test failed ' +
  'for the ninth time, so I marked it a known issue and gave myself a promotion.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
// Local check: node main.ts writes exactly the submitted one-line entry.
