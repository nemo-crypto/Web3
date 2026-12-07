import assert from 'node:assert/strict';
import test from 'node:test';
import { quoteSwap } from './lab-models.mjs';

test('near-spot swaps retain their small but positive price impact', () => {
  const input = {
    inputReserve: 1_000_000_000, outputReserve: 1_000_000_000,
    amount: 0.000001, feeBps: 0, toleranceBps: 0,
  };
  const { deviation } = quoteSwap(input);
  assert.ok(Math.abs(deviation - 1e-13) < 1e-25);

  const withFee = quoteSwap({ ...input, feeBps: 30 });
  assert.ok(Math.abs(withFee.deviation - 0.3) < 1e-10);
});
