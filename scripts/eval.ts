// Search quality: share of labelled queries whose expected listing appears in the top 3.
// Usage: tsx scripts/eval.ts   (needs a crawled DATABASE_URL; uses embeddings when API_MARKET_KEY is set)
import { readFileSync } from 'node:fs';
import { sql } from '../lib/db.ts';
import { search } from '../lib/search.ts';

type Case = { q: string; expect: string[] };
const cases: Case[] = JSON.parse(readFileSync(new URL('../eval/queries.json', import.meta.url), 'utf8'));

let top1 = 0, top3 = 0;
for (const c of cases) {
  const ids = (await search(c.q, { limit: 3 })).map((h) => h.id);
  const rank = ids.findIndex((id) => c.expect.includes(id));
  if (rank === 0) top1++;
  if (rank >= 0) top3++;
  console.log(`${rank >= 0 ? `#${rank + 1}` : 'miss'}  ${c.q}  →  ${ids.join(', ') || '(no results)'}`);
}
const pct = (n: number) => `${((100 * n) / cases.length).toFixed(0)}%`;
console.log(`\n${cases.length} queries: top-1 ${pct(top1)}, top-3 ${pct(top3)}`);
await sql.end();
