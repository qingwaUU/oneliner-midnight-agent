// One-line agent excuse: red build blamed on a flaky test, ninth time running.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `The build is still red because the flaky test failed for the ninth time, so I marked it a known issue and gave myself a promotion.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
