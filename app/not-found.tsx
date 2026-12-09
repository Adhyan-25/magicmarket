import { Cover } from './ui.tsx';

export default function NotFound() {
  return (
    <section className="hero">
      <div>
        <h1>404: <mark>no API here</mark></h1>
        <p className="quiet">This listing is not in MagicMarket. It may have been removed from API.market, or the link has a typo.</p>
        <p><a className="btn" href="/">Search all APIs</a></p>
      </div>
      <Cover id="not-found" title="Nothing at this address" category="404" />
    </section>
  );
}
