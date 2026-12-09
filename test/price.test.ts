import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceSummary } from '../lib/search.ts';

test('summarises free calls, per-call and monthly prices', () => {
  assert.equal(priceSummary([
    { monthly_usd: 0, included_calls: 400, per_call_usd: null },
    { monthly_usd: '7.5', included_calls: '5000', per_call_usd: null },
    { monthly_usd: 0, included_calls: 0, per_call_usd: '0.005' },
  ]), '400 free calls · $0.005 per call · from $7.5/month');
  assert.equal(priceSummary([]), 'see listing');
});
