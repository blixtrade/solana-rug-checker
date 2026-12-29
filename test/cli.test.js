import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFailOn } from '../lib/cli.js';

test('parseFailOn defaults and accepts the full 0-100 range', () => {
  assert.equal(parseFailOn(undefined), 60);
  assert.equal(parseFailOn('0'), 0);
  assert.equal(parseFailOn('100'), 100);
});

test('parseFailOn rejects invalid values', () => {
  for (const bad of ['abc', true, '101', '-1', '1.5', '']) assert.throws(() => parseFailOn(bad), /--fail-on must be a number/);
});
