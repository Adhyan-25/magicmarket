// Hourly: copy API.market's own uptime monitors into status_monitors. No API key, no cost.
import { sql } from '../lib/db.ts';
import { STATUS_BASE, parseKuma } from '../lib/status.ts';

const get = async (path: string) => {
  const r = await fetch(`${STATUS_BASE}${path}`, { signal: AbortSignal.timeout(30_000) });
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return r.json();
};

const rows = parseKuma(await get('/dash'), await get('/heartbeat/dash'));
for (const m of rows) {
  await sql`
    insert into status_monitors (monitor_id, name, up_24h, last_status, last_at, seen_at)
    values (${m.monitor_id}, ${m.name}, ${m.up_24h}, ${m.last_status}, ${m.last_at}, now())
    on conflict (monitor_id) do update set name = excluded.name, up_24h = excluded.up_24h,
      last_status = excluded.last_status, last_at = excluded.last_at, seen_at = now()`;
}
await sql`delete from status_monitors where seen_at < now() - interval '2 days'`;
console.log(`${rows.length} monitors saved`);
await sql.end();
