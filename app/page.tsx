import { search, type Hit } from '@/lib/search.ts';
import { LIGHT_LABEL } from '@/lib/health.ts';
import { parseFilters } from '@/lib/filters.ts';

export const dynamic = 'force-dynamic';

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const q = params.q?.trim() ?? '';
  const filters = parseFilters(params);
  let hits: Hit[] = [];
  let error = '';
  if (q) {
    try {
      hits = await search(q, filters);
    } catch (e) {
      console.error(e);
      error = 'Search is unavailable right now. Please try again in a minute.';
    }
  }

  return (
    <>
      <h1>Find the right API in plain English</h1>
      <p className="quiet">Describe what you want to do. Results come from API.market, ranked by relevance, usage and health.</p>
      <form className="search" action="/" method="get" role="search">
        <label htmlFor="q" className="quiet" style={{ position: 'absolute', left: -9999 }}>What do you want to do?</label>
        <input id="q" type="search" name="q" defaultValue={q} placeholder="e.g. swap a face in a 2-minute video" autoFocus />
        <button type="submit">Search</button>
        <div className="filters">
          <label><input type="checkbox" name="free" value="1" defaultChecked={filters.freeOnly} /> Free tier only</label>
          <label>Max $ per call <input type="number" name="max" step="0.0001" min="0" defaultValue={params.max ?? ''} /></label>
        </div>
      </form>

      {error && <p role="alert">{error}</p>}
      {q && !error && hits.length === 0 && <p>No APIs match that yet. Try fewer or different words.</p>}

      <ol className="hits">
        {hits.map((h) => (
          <li key={h.id}>
            <h2><a href={`/store/${h.id}`}>{h.title}</a></h2>
            <div className="meta">
              <span className={`light ${h.light}`}>● {LIGHT_LABEL[h.light]}{h.activity_only && h.light !== 'unknown' ? ' (activity only)' : ''}</span>
              <span>by {h.workspace}</span>
              <span>{h.price}</span>
              <span>{h.total_calls.toLocaleString('en-US')} calls</span>
              {h.rating != null && h.review_count > 0 && <span>★ {h.rating.toFixed(1)} ({h.review_count})</span>}
            </div>
            <p>{h.description}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
