import { notFound } from 'next/navigation';
import { getListing } from '@/lib/search.ts';
import { LIGHT_LABEL } from '@/lib/health.ts';

export const dynamic = 'force-dynamic';

export default async function ListingPage({ params }: { params: Promise<{ workspace: string; slug: string }> }) {
  const { workspace, slug } = await params;
  const l = await getListing(`${workspace}/${slug}`);
  if (!l) notFound();
  const badge = `/badge/${l.id}`;

  return (
    <>
      <p className="quiet"><a href="/">Search</a> / {l.workspace}</p>
      <h1>{l.title}</h1>
      <div className="meta">
        <span className={`light ${l.light}`}>● {LIGHT_LABEL[l.light]}</span>
        <span>{l.price}</span>
        <span>{l.total_calls.toLocaleString('en-US')} calls</span>
        <span>{l.subscribers.toLocaleString('en-US')} subscribers</span>
        {l.rating != null && l.review_count > 0 && <span>★ {l.rating.toFixed(1)} ({l.review_count})</span>}
      </div>
      <p><a href={l.url}>Open on API.market →</a></p>
      <p style={{ whiteSpace: 'pre-line' }}>{l.description}</p>

      <h2>Health</h2>
      <table>
        <tbody>
          <tr><th>Last growth in calls</th><td>{l.last_growth ? new Date(l.last_growth).toISOString().slice(0, 10) : 'not seen yet'}</td></tr>
          <tr><th>Probes, last 7 days</th><td>{l.probe_runs ? `${l.probe_runs} runs, ${(Number(l.success_rate) * 100).toFixed(1)}% ok, median ${Math.round(Number(l.median_ms))} ms` : 'not probed (activity only)'}</td></tr>
          <tr><th>Last crawled</th><td>{new Date(l.crawled_at).toISOString().slice(0, 16).replace('T', ' ')} UTC</td></tr>
        </tbody>
      </table>
      <p className="quiet">Badge: <img src={badge} alt={`Health: ${LIGHT_LABEL[l.light]}`} style={{ verticalAlign: 'middle' }} /> <code>{`![health](https://<your-domain>${badge})`}</code></p>

      <h2>Plans</h2>
      <table>
        <thead><tr><th>Plan</th><th>Per month</th><th>Included calls</th><th>Per extra call</th></tr></thead>
        <tbody>
          {l.plans.map((p) => (
            <tr key={p.name}><td>{p.name}</td><td>${Number(p.monthly_usd)}</td><td>{Number(p.included_calls).toLocaleString('en-US')}</td><td>{p.per_call_usd == null ? 'hard limit' : `$${Number(p.per_call_usd)}`}</td></tr>
          ))}
        </tbody>
      </table>

      <h2>Endpoints ({l.endpoints.length})</h2>
      <table>
        <tbody>
          {l.endpoints.map((e) => <tr key={`${e.method} ${e.path}`}><td><code>{e.method}</code></td><td><code>{e.path}</code></td></tr>)}
        </tbody>
      </table>
    </>
  );
}
