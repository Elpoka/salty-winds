'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const W = require('../werft.js');

test('all three built-in ship templates pass check()', () => {
  for (let k = 0; k < 3; k++) {
    const template = W.tpl(k);
    const result = W.check(template.d);
    assert.equal(result.ok, true, `${template.n}: ${result.errs.map(e => e.k).join('; ')}`);
  }
});

test('enc/dec round-trips the same plan', () => {
  for (let k = 0; k < 3; k++) {
    const plan = W.tpl(k).d;
    assert.deepEqual(W.dec(W.enc(plan)), plan);
  }
});

test('dec rejects invalid input and invalid piece placement', () => {
  for (const input of [null, undefined, 7, '', '1', 'x'.repeat(4 + 5 * W.N)]) {
    assert.equal(W.dec(input), null);
  }
  const encoded = W.enc(W.blank());
  // A cabin is not permitted on layer 0, even though it is a known piece code.
  const invalidPlacement = encoded.slice(0, 4) + 's' + encoded.slice(5);
  assert.equal(W.dec(invalidPlacement), null);
});

test('single-tile bow-row cannon is assigned to the side with fewer guns', () => {
  const plan = W.tpl(2).d; // Galeone has equal port/starboard cannon totals.
  const tipIndex = 3; // row 0, col 3: its deck/ship extent is one tile wide.
  W.put(plan, 3, tipIndex, 'q');

  const result = W.check(plan);
  assert.equal(result.ok, true, result.errs.map(e => e.k).join('; '));
  // Left/port is index 0; with the prior totals tied, the suggested tie-break is port.
  assert.deepEqual(result.st.guns.map(side => side.length), [8, 7]);
  assert.equal(result.st.guns[0].some(([i]) => i === tipIndex), true);
  assert.equal(result.st.guns[1].some(([i]) => i === tipIndex), false);
});
