#!/usr/bin/env node
import { nairaToWords } from './index.js';

const args = process.argv.slice(2);
const only = args.includes('--only');
const caseArg = args.find((a) => a.startsWith('--case='));
const amounts = args.filter((a) => !a.startsWith('--'));

if (!amounts.length) {
  console.error('Usage: naira-words <amount> [--case=sentence|title|upper|lower] [--only]');
  console.error('Example: naira-words 1250.50 --case=title --only');
  process.exit(1);
}

try {
  for (const amount of amounts) {
    console.log(nairaToWords(amount, { only, case: caseArg ? caseArg.slice(7) : 'sentence' }));
  }
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
