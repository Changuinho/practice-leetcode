// Runs the examples for a single problem file. Used by run.js, which runs it in
// a child process so an infinite loop in a solution cannot hang everything.
// Usage: node test/run-one.js <file-name-without-.js>
// Exit code: 0 = all examples passed, 1 = something failed.
const path = require('path');
const helpers = require('./helpers');
const cases = require('./cases');

globalThis.ListNode = helpers.ListNode;
globalThis.TreeNode = helpers.TreeNode;
globalThis._Node = helpers._Node;

const SRC = process.env.LEETCODE_SRC || path.join(__dirname, '..', 'src');
const name = process.argv[2];
const spec = cases[name];

const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
const green = paint(32);
const red = paint(31);
const dim = paint(2);
const bold = paint(1);

const clone = (x) => (x === undefined ? undefined : structuredClone(x));
const show = (x) => {
  if (x === undefined) return 'undefined';
  const s = JSON.stringify(x);
  return s.length > 300 ? s.slice(0, 300) + '...' : s;
};

if (!spec) {
  console.log(red(`No test cases found for ${name}`));
  process.exit(1);
}

let mod;
try {
  mod = require(path.join(SRC, name + '.js'));
} catch (err) {
  console.log(red(`✗ ${name}: could not load file`));
  console.log('    ' + err.message);
  process.exit(1);
}

function runFunctionCase(input) {
  if (spec.run) return spec.run(mod, clone(input), helpers);
  const fn = spec.fn ? mod[spec.fn] : mod;
  if (typeof fn !== 'function') throw new Error('module.exports is not a function');
  const args = clone(input).map((a, i) => {
    const conv = spec.args && spec.args[i];
    return conv ? helpers.inputConverters[conv](a) : a;
  });
  let got = fn(...args);
  if (spec.inplace !== undefined) got = args[spec.inplace];
  // undefined usually means "forgot to return": keep it visible instead of converting to []
  if (spec.ret && got !== undefined) got = helpers.outputConverters[spec.ret](got);
  return got;
}

// "nums = [2,7,11,15], target = 9" using the function's own parameter names.
function showInput(input) {
  const fn = spec.fn ? mod[spec.fn] : mod;
  const m = !spec.run && typeof fn === 'function' && fn.toString().match(/^[^(]*\(([^)]*)\)/);
  const names = m ? m[1].split(',').map((s) => s.trim()).filter(Boolean) : [];
  if (names.length !== input.length) return show(input);
  return names.map((n, i) => `${n} = ${show(input[i])}`).join(', ');
}

// Design problems: ops = ["Cls","method",...], args = [[ctorArgs],[methodArgs],...]
function runDesignCase(ops, args) {
  const Cls = mod;
  if (typeof Cls !== 'function') throw new Error('module.exports is not a class/constructor');
  const obj = new Cls(...clone(args[0]));
  const out = [null];
  for (let i = 1; i < ops.length; i++) {
    if (typeof obj[ops[i]] !== 'function') throw new Error(`method ${ops[i]} is not defined`);
    const r = obj[ops[i]](...clone(args[i]));
    out.push(r === undefined ? null : r);
  }
  return out;
}

function compare(got, expected) {
  const check = spec.check || 'exact';
  if (typeof check === 'function') return check(got, expected);
  if (spec.design && check === 'float') {
    return (
      Array.isArray(got) &&
      got.length === expected.length &&
      got.every((g, i) =>
        typeof expected[i] === 'number' ? helpers.comparators.float(g, expected[i]) : g === expected[i],
      )
    );
  }
  return helpers.comparators[check](got, expected);
}

const titleMatch = require('fs')
  .readFileSync(path.join(SRC, name + '.js'), 'utf8')
  .match(/^\s*\*\s*(\d+\.\s.+)$/m);
const header = titleMatch ? titleMatch[1].trim() : name;
const lines = [];
let passed = 0;

spec.cases.forEach((c, i) => {
  const label = `Example ${i + 1}`;
  let input, expected, got, error;
  try {
    if (spec.design) {
      input = { ops: c[0], args: c[1] };
      expected = c[2];
      got = runDesignCase(c[0], c[1]);
    } else {
      [input, expected] = c;
      got = runFunctionCase(input);
    }
  } catch (err) {
    error = err;
  }

  const ok = !error && compare(got, expected);
  if (ok) {
    passed++;
    lines.push(`    ${green('✓')} ${label}`);
    return;
  }
  lines.push(`    ${red('✗')} ${label}`);
  if (spec.design) {
    lines.push(dim(`        Ops:      ${show(input.ops)}`));
    lines.push(dim(`        Args:     ${show(input.args)}`));
  } else {
    lines.push(dim(`        Input:    ${showInput(input)}`));
  }
  lines.push(`        Expected: ${show(expected)}${spec.check === 'oneOf' ? ' (any of these)' : ''}`);
  if (error) {
    lines.push(red(`        Error:    ${error.message}`));
    const frame = (error.stack || '').split('\n').find((l) => l.includes(SRC));
    if (frame) lines.push(dim(`                  ${frame.trim()}`));
  } else {
    lines.push(`        Got:      ${show(got)}`);
  }
});

const total = spec.cases.length;
const allOk = passed === total;
console.log(`${allOk ? green('✓') : red('✗')} ${bold(header)} ${dim(`(${passed}/${total})`)}`);
if (!allOk || process.env.VERBOSE) console.log(lines.join('\n'));
process.exit(allOk ? 0 : 1);
