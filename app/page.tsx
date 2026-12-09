import { search, related, topCategories, type Hit } from '@/lib/search.ts';
import { parseFilters } from '@/lib/filters.ts';
import { Cover, CardRow, LightTag, SearchIcon, Stars, plain } from './ui.tsx';

export const dynamic = 'force-dynamic';

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const q = params.q?.trim() ?? '';
  const filters = parseFilters(params);
  let hits: Hit[] = [];
  let popular: Hit[] = [];
  let categories: string[] = [];
  let error = '';
  try {
    categories = await topCategories();
    if (q) hits = await search(q, filters);
    else popular = await related({ categories: filters.category ? [filters.category] : [], limit: 10 });
  } catch (e) {
    console.error(e);
    error = 'Search is unavailable right now. Please try again in a minute.';
  }

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">API DISCOVERY</p>
          <h1>Find the right API <mark>in plain English.</mark></h1>
          <p className="quiet">Describe what you want to build. Compare APIs by relevance, usage, and health before you commit.</p>
          <form action="/" method="get" role="search" aria-label="Search and filter the API catalog">
            <div className="searchbox big">
              <label htmlFor="q" className="sr-only">What do you want to do?</label>
              <SearchIcon />
              <input id="q" type="search" name="q" defaultValue={q} placeholder="e.g. swap a face in a 2-minute video" />
              <button type="submit" className="btn">Search</button>
            </div>
            <div className="filters">
              <label><input type="checkbox" name="free" value="1" defaultChecked={filters.freeOnly} /> Free tier only</label>
              <label>Max $ per call <input type="number" name="max" step="0.0001" min="0" defaultValue={params.max ?? ''} /></label>
              <label>Category{' '}
                <select name="category" defaultValue={filters.category ?? ''}>
                  <option value="">Any</option>
                  {categories.map((c) => <option key={c} value={c}>{c.replace(/-/g, ' ')}</option>)}
                </select>
              </label>
            </div>
          </form>
        </div>
        <div className="hero-panel">
          <div className="panel-heading"><span>How ranking works</span><span aria-hidden="true">INDEX / 03</span></div>
          <ol>
            <li><span aria-hidden="true">01</span><div><strong>Relevance</strong><p>Find APIs that match the task.</p></div></li>
            <li><span aria-hidden="true">02</span><div><strong>Usage</strong><p>See how often an API is called.</p></div></li>
            <li><span aria-hidden="true">03</span><div><strong>Health</strong><p>Check available reliability signals.</p></div></li>
          </ol>
        </div>
      </section>

      {error && <p className="catalog-message" role="alert">{error}</p>}

      {q && !error && (
        <>
          <div className="results-head">
            <h2 className="section-title">Results for “{q}”</h2>
            <span className="quiet">{hits.length} found</span>
          </div>
          {hits.length === 0 && <p className="catalog-message">No APIs match that yet. Try fewer or different words.</p>}
          <ol className="hits">
            {hits.map((h) => (
              <li key={h.id} className="hit">
                <a href={`/store/${h.id}`} tabIndex={-1} aria-hidden="true"><Cover id={h.id} title={h.title} mini /></a>
                <div>
                  <h3><a href={`/store/${h.id}`}>{h.title}</a></h3>
                  <div className="meta">
                    <span>by {h.workspace}</span>
                    <span>{h.total_calls.toLocaleString('en-US')} calls</span>
                    <Stars rating={h.rating} count={h.review_count} />
                  </div>
                  <p>{plain(h.description)}</p>
                </div>
                <div className="side">
                  <span className="price-box">{h.price}</span>
                  <LightTag light={h.light} activityOnly={h.activity_only} />
                </div>
              </li>
            ))}
          </ol>
        </>
      )}

      {!q && !error && (
        <CardRow title={filters.category ? `Most used in ${filters.category.replace(/-/g, ' ')}` : 'Most used APIs'} hits={popular} />
      )}
    </>
  );
}
