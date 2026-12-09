# MagicMarket

Find the right API on [API.market](https://api.market) by describing what you want to do. Results are ranked by relevance, usage and health, on a website and as an MCP server for AI agents.

Unofficial prototype, not affiliated with API.market.

How it is built: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Run it locally

Needs Node 22 and Postgres 16 with [pgvector](https://github.com/pgvector/pgvector).

```bash
npm install
cp .env.example .env.local        # then fill in the two values
export $(cat .env.local | xargs)
npm run db:migrate                # create tables (safe to re-run)
npm run crawl -- 50               # crawl 50 listings; no number = all, about 40 minutes
npm run embed                     # embed new or changed listings
npm run dev                       # http://localhost:3000
```

Without `API_MARKET_KEY`, search still works using full-text only.

## Use it from an AI agent

Add `https://<your-domain>/mcp` as a remote MCP server (streamable HTTP, no auth). Tools:

- `find_api(query, free_only?, max_price_per_call_usd?, limit?)`
- `get_api(id)`

For example, in Claude Code: `claude mcp add magicmarket --transport http https://<your-domain>/mcp`.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fanshika-sharma-ya%2Fmagicmarket&env=DATABASE_URL,API_MARKET_KEY&envDescription=Neon%20connection%20string%20and%20your%20API.market%20key&project-name=magicmarket)

The button does step 2 for you; steps 1 and 3 are still needed. Optional: set `EMBED_DAILY_CAP` to change the daily limit on paid query embeddings (default 2000).

1. Create a Neon Postgres database and copy its connection string.
2. Import this repo in Vercel and set `DATABASE_URL` and `API_MARKET_KEY` as environment variables.
3. In GitHub, add the same two values under Settings → Secrets and variables → Actions. The `jobs` workflow then crawls nightly and probes hourly. Run it once by hand from the Actions tab to fill the database.

## Health probes

API.market's own status page (status.api.market) is read hourly for free by `npm run status`, so the listings it monitors get a live light with no key and no spend.


Probes make real paid calls, so targets are added by hand after checking the URL works in the API.market playground:

```sql
insert into probe_targets (listing_id, method, url, body, cost_usd)
values ('aedbx/aerodatabox', 'GET', '<gateway URL from the playground>', null, 0);
```

`cost_usd` is what one call costs on your plan (0 on a free tier). The prober stops for the month once the next call would pass `PROBE_MONTHLY_BUDGET_USD` (default $5).

## Tests

```bash
npm test                                              # unit tests
TEST_DATABASE_URL=postgres://... npm test             # also database tests; WIPES that database
npm run eval                                          # search quality on eval/queries.json (needs a crawled DATABASE_URL)
```
