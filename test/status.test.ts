import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseKuma } from '../lib/status.ts';

test('parseKuma takes the newest heartbeat and the 24h uptime per monitor', () => {
  const rows = parseKuma(
    { publicGroupList: [{ monitorList: [{ id: 53, name: '/magicapi/faceswap-v2/faceswap/video/run' }, { id: 9, name: 'quiet' }] }] },
    {
      heartbeatList: { '53': [{ status: 1, time: '2026-12-09 05:53:44.377' }, { status: 0, time: '2026-12-09 05:43:44.377' }] },
      uptimeList: { '53_24': 0.98 },
    },
  );
  assert.deepEqual(rows, [
    { monitor_id: 53, name: '/magicapi/faceswap-v2/faceswap/video/run', up_24h: 0.98, last_status: 1, last_at: '2026-12-09T05:53:44.377Z' },
    { monitor_id: 9, name: 'quiet', up_24h: null, last_status: null, last_at: null },
  ]);
});
