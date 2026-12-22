import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('./cli.js', import.meta.url));
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });

test('cli: prints an amount in words', () => {
  const { status, stdout } = run('1250.50', '--case=title', '--only');
  assert.equal(status, 0);
  assert.equal(stdout, 'One Thousand Two Hundred and Fifty Naira and Fifty Kobo Only\n');
});

test('cli: prints one line per amount', () => {
  const { status, stdout } = run('20', '5000');
  assert.equal(status, 0);
  assert.equal(stdout, 'Twenty naira\nFive thousand naira\n');
});

test('cli: exits with usage when no amount is given', () => {
  const { status, stderr } = run('--only');
  assert.equal(status, 1);
  assert.match(stderr, /^Usage: naira-words/);
});

test('cli: exits with an error for a bad amount', () => {
  const { status, stderr } = run('abc');
  assert.equal(status, 1);
  assert.match(stderr, /Not a valid amount: abc/);
});
