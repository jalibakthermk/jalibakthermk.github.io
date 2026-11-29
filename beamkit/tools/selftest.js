#!/usr/bin/env node
/* Checks beamKit's pure maths helpers. Run: node tools/selftest.js */
const fs = require('fs'), path = require('path'), assert = require('assert');
const src = fs.readFileSync(path.join(__dirname, '..', 'beamkit.js'), 'utf8');
const doc = { readyState: 'complete', getElementById: () => 1, querySelectorAll: () => [], documentElement: { getAttribute: () => null } };
const win = { document: doc };
new Function('window', 'document', src)(win, doc);
const { niceTicks, fmt } = win.beamKit;

assert.deepStrictEqual(niceTicks(-3, 7), [-2, 0, 2, 4, 6]);
assert.deepStrictEqual(niceTicks(5, 5), [5]);
assert.ok(niceTicks(0.3 * 1e4, (0.1 + 0.2) * 1e4).length <= 50); // used to hang
assert.ok(niceTicks(0, 1e-12).length <= 50);                      // used to return ~5000 zeros
assert.strictEqual(fmt(999.7), '1000');
assert.strictEqual(fmt(-999.9), '-1000');
assert.strictEqual(fmt(12.345), '12.3');
assert.strictEqual(fmt(0), '0');
assert.strictEqual(fmt(NaN), '—');
console.log('beamKit selftest: ok');
