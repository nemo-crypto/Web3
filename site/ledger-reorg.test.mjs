import assert from 'node:assert/strict';
import test from 'node:test';
import { reconcilePayment } from './lab-models.mjs';

test('a later block inclusion survives a delayed removal or replay of the old block', () => {
  const due = 25_000_000n;
  const original = {
    type: 'deposit', chain: 'example-chain', asset: 'USDC',
    tx: 'A', log: 0, block: 'original', amount: due,
  };
  const replacement = { ...original, block: 'replacement' };
  const originalRemoved = { ...original, type: 'removed' };
  const result = reconcilePayment(due, [original, replacement, original, originalRemoved]);
  assert.equal(result.received, due);
  assert.deepEqual(result.active, [replacement]);
  assert.deepEqual(result.records, ['已入账', '已更新区块', '已去重', '原记录未入账']);
});
