import { test } from 'node:test';
import assert from 'node:assert/strict';
import { teamFor } from './teamFor.ts';

test('birth year maps to the right team and fee', () => {
  assert.deepEqual([teamFor(2016)?.teams, teamFor(2016)?.fee], [['mini'], 100]);
  assert.deepEqual(teamFor(2014)?.teams, []);
  assert.deepEqual([teamFor(2012)?.teams, teamFor(2012)?.fee], [['u16'], 165]);
  assert.deepEqual([teamFor(2009)?.teams, teamFor(2009)?.fee], [['u18'], 165]);
  assert.equal(teamFor(2008)?.fee, 220);
  assert.deepEqual(teamFor(1980)?.teams, ['seniors', 'loisir']);
  assert.equal(teamFor(Number.NaN), null);
});
