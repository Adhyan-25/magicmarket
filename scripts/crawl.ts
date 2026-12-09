// Nightly: read every api.market product page and refresh listings, plans, endpoints and today's activity snapshot.
// Usage: tsx scripts/crawl.ts [limit]
import { sql } from '../lib/db.ts';
import { parseProductPage, productUrls } from '../lib/parse.ts';
import { saveListing } from '../lib/save.ts';

const UA = 'magicmarket-crawler (+https://github.com/anshika-sharma-ya/magicmarket)';
const DELAY_MS = 1000; // robots.txt asks for Crawl-delay: 1
const limit = Number(process.argv[2]) || Infinity;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const sitemap = await fetch('https://api.market/sitemap.xml', { headers: { 'user-agent': UA } });
if (!sitemap.ok) throw new Error(`sitemap ${sitemap.status}`);
const urls = productUrls(await sitemap.text()).slice(0, limit);
console.log(`${urls.length} product pages`);

const startedAt = new Date();
let saved = 0, skipped = 0, failed = 0;
for (const url of urls) {
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30_000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const parsed = parseProductPage(await r.text());
    if (parsed) { await saveListing(parsed); saved++; } else skipped++;
  } catch (e) {
    failed++;
    console.warn(`failed ${url}: ${(e as Error).message}`);
  }
  await sleep(DELAY_MS);
}

// Drop listings gone from the sitemap for a week, but only after a healthy crawl so an outage never wipes data.
if (limit === Infinity && failed < urls.length * 0.1) {
  const gone = await sql`delete from listings where crawled_at < ${startedAt}::timestamptz - interval '7 days' returning id`;
  console.log(`removed ${gone.length} stale listings`);
}
console.log({ saved, skipped, failed });
await sql.end();
if (failed > urls.length * 0.1) process.exit(1);
