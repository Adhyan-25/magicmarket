import type { Hit, Light } from '@/lib/search.ts';
import { LIGHT_LABEL } from '@/lib/health.ts';

const COVERS = ['#ffd3c4', '#e8dcff', '#ffe0a5', '#cbe8d7', '#c9e2fc'];

// Listing descriptions are Markdown; cards and covers want plain words.
export const plain = (md: string) =>
  md.replace(/[#*_`>|\[\]]/g, ' ').replace(/\(https?:[^)]*\)/g, ' ').replace(/\b(Overview)\b/g, ' ').replace(/\s+/g, ' ').trim();

// API.market has no product images, so each listing gets a printed "cover" with a colour picked from its id.
export function Cover({ id, title, category, big = false, mini = false }: { id: string; title: string; category?: string; big?: boolean; mini?: boolean }) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const bg = COVERS[h % COVERS.length];
  const name = title.replace(/[^\p{L}\p{N}\s&.,:+-]/gu, '').trim();
  return (
    <div className={`cover${big ? ' big' : ''}${mini ? ' mini' : ''}`} style={{ background: bg }} aria-hidden="true">
      <span className="cover-title">{name}</span>
      {category && <span className="cover-cat">{category.replace(/-/g, ' ')}</span>}
      <span className="cover-disc" />
    </div>
  );
}

export function LightTag({ light, activityOnly }: { light: Light; activityOnly?: boolean }) {
  return (
    <span className={`light ${light}`}>
      ● {LIGHT_LABEL[light]}{activityOnly && light !== 'unknown' ? ' · activity only' : ''}
    </span>
  );
}

export function Stars({ rating, count }: { rating: number | null; count: number }) {
  if (rating == null || count === 0) return <span className="quiet">no reviews yet</span>;
  const full = Math.round(rating);
  return (
    <span className="stars" aria-label={`${rating.toFixed(1)} out of 5 from ${count} reviews`}>
      {'★'.repeat(full)}<span className="off">{'★'.repeat(5 - full)}</span> {rating.toFixed(1)} ({count})
    </span>
  );
}

export function Card({ hit }: { hit: Hit }) {
  return (
    <article className="card">
      <a href={`/store/${hit.id}`} className="card-link">
        <Cover id={hit.id} title={hit.title} category={hit.categories[0]} />
        <span className="card-by">{hit.workspace}</span>
        <h3>{hit.title}</h3>
      </a>
      <p className="card-price">{hit.price}</p>
      <LightTag light={hit.light} />
    </article>
  );
}

export function CardRow({ title, hits }: { title: string; hits: Hit[] }) {
  if (!hits.length) return null;
  return (
    <section className="row">
      <h2 className="section-title">{title}</h2>
      <div className="cards">{hits.map((h) => <Card key={h.id} hit={h} />)}</div>
    </section>
  );
}

export function SearchIcon() {
  return <svg className="glass" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>;
}

// The small search in the header; the home page has its own with filters.
export function SearchBox() {
  return (
    <form className="searchbox" action="/" method="get" role="search" aria-label="Quick API search">
      <label htmlFor="q-top" className="sr-only">Search APIs</label>
      <SearchIcon />
      <input id="q-top" type="search" name="q" placeholder="Search APIs" />
    </form>
  );
}
