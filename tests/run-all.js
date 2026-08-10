#!/usr/bin/env node
// Minimal zero-dependency test runner.
// Usage: npm test
const fs = require('fs');
const path = require('path');

const state = { passed: 0, failed: 0, failures: [] };
let currentSuite = '';

global.describe = (name, fn) => { currentSuite = name; fn(); };

global.it = (name, fn) => {
  try {
    fn();
    state.passed++;
    console.log(`  \x1b[32m✓\x1b[0m ${name}`);
  } catch (err) {
    state.failed++;
    state.failures.push({ suite: currentSuite, name, err });
    console.log(`  \x1b[31m✗\x1b[0m ${name}`);
    console.log(`      ${err.message}`);
  }
};

global.expect = (actual) => ({
  toBe(expected) {
    if (!Object.is(actual, expected)) {
      throw new Error(`expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
    }
  },
  toBeCloseTo(expected, digits = 2) {
    const diff = Math.abs(actual - expected);
    if (!(diff < Math.pow(10, -digits) / 2)) {
      throw new Error(`expected ~${expected} (±${digits}dp), got ${actual}`);
    }
  },
  toThrow() {
    if (typeof actual !== 'function') throw new Error('expect(fn).toThrow() needs a function');
    let threw = false;
    try { actual(); } catch (_) { threw = true; }
    if (!threw) throw new Error('expected function to throw, it did not');
  },
  toEqual(expected) {
    const a = JSON.stringify(actual);
    const b = JSON.stringify(expected);
    if (a !== b) throw new Error(`expected ${b}, got ${a}`);
  }
});

const dir = __dirname;
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.test.js')).sort();

console.log('\nclaude-workshop-starter — test run\n');
for (const f of files) {
  console.log(`\x1b[1m${f}\x1b[0m`);
  require(path.join(dir, f));
  console.log('');
}

console.log(`${state.passed} passed, ${state.failed} failed\n`);
process.exit(state.failed > 0 ? 1 : 0);
