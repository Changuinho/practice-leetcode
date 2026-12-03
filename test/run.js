// Test runner for the problems in src/.
//
//   npm test                 run every problem you have started (skips untouched ones)
//   npm test -- 1 206        run problems by number
//   npm test -- two-sum      run problems whose file name contains the text
//   npm test -- --all        run every problem, including untouched ones
//   npm test -- -v 1         also list the examples that passed
//
// Each problem runs in its own process with a time limit, so an infinite loop
// in one solution does not block the rest.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const cases = require('./cases');

const SRC = process.env.LEETCODE_SRC || path.join(__dirname, '..', 'src');
const TIME_LIMIT_MS = Number(process.env.TIME_LIMIT_MS) || 5000;

const argv = process.argv.slice(2);
const runAll = argv.includes('--all');
const verbose = argv.includes('-v') || argv.includes('--verbose');
const filters = argv.filter((a) => !a.startsWith('-'));

const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
const green = paint(32);
const red = paint(31);
const yellow = paint(33);
const dim = paint(2);

const files = fs
  .readdirSync(SRC)
  .filter((f) => /^\d{4}-.+\.js$/.test(f))
  .map((f) => f.slice(0, -3))
  .sort();

const matches = (name) =>
  filters.some((f) => (/^\d+$/.test(f) ? Number(name.slice(0, 4)) === Number(f) : name.includes(f.toLowerCase())));

// A problem is "not started" when every function body in it is still empty.
function isUntouched(name) {
  const code = fs
    .readFileSync(path.join(SRC, name + '.js'), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '');
  const fns = code.match(/function\s*\([^)]*\)\s*\{/g) || [];
  const empty = code.match(/function\s*\([^)]*\)\s*\{\s*\}/g) || [];
  return fns.length > 0 && fns.length === empty.length;
}

const selected = filters.length ? files.filter(matches) : files;
if (filters.length && !selected.length) {
  console.log(red(`No problem matches: ${filters.join(' ')}`));
  process.exit(1);
}

let passed = 0;
let failed = 0;
let skipped = 0;
const failedNames = [];

for (const name of selected) {
  if (!cases[name]) {
    console.log(yellow(`? ${name}: no test cases defined`));
    continue;
  }
  if (!filters.length && !runAll && isUntouched(name)) {
    skipped++;
    continue;
  }
  const res = spawnSync(process.execPath, [path.join(__dirname, 'run-one.js'), name], {
    stdio: 'inherit',
    timeout: TIME_LIMIT_MS,
    env: { ...process.env, ...(verbose ? { VERBOSE: '1' } : {}) },
  });
  if (res.status === 0) {
    passed++;
  } else {
    failed++;
    failedNames.push(name);
    if (res.error && res.error.code === 'ETIMEDOUT') {
      console.log(red(`✗ ${name}: Time Limit Exceeded (over ${TIME_LIMIT_MS} ms; infinite loop?)`));
    } else if (res.signal) {
      console.log(red(`✗ ${name}: process ended by ${res.signal}`));
    }
  }
}

console.log('');
const parts = [green(`${passed} passed`)];
if (failed) parts.push(red(`${failed} failed`));
if (skipped) parts.push(dim(`${skipped} not started (run with --all to include)`));
console.log(parts.join(', '));
if (!passed && !failed && skipped) {
  console.log(dim('Write a solution in src/, or run a single problem: npm test -- 1'));
}
process.exit(failed ? 1 : 0);
