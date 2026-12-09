import type { ReactNode } from 'react';
import { SearchBox } from './ui.tsx';
import './globals.css';

export const metadata = {
  title: 'MagicMarket: find the right API in plain English',
  description: 'Search API.market listings by what you want to do, ranked by relevance, usage and health. Unofficial prototype.',
};

const REPO = 'https://github.com/anshika-sharma-ya/magicmarket';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="frame">
          <header className="top">
            <a href="/" className="logo" aria-label="MagicMarket home"><span className="brand-icon" aria-hidden="true">M</span><span>MagicMarket</span></a>
            <nav className="nav" aria-label="Main navigation">
              <a href="/">Search</a>
              <a href={`${REPO}/blob/main/docs/ARCHITECTURE.md`}>How it works</a>
              <a href={`${REPO}#use-it-from-an-ai-agent`}>For agents (MCP)</a>
            </nav>
            <div className="top-search"><SearchBox /></div>
          </header>
          <main id="main">{children}</main>
          <footer className="foot">
            <a href="/" className="logo small" aria-label="MagicMarket home"><span className="brand-icon" aria-hidden="true">M</span><span>MagicMarket</span></a>
            <div>
              <a href="/">Search</a><br />
              <a href={`${REPO}/blob/main/docs/ARCHITECTURE.md`}>How it works</a><br />
              <a href={REPO}>Source code</a>
            </div>
            <p className="quiet">Unofficial prototype, not affiliated with API.market. Data from public API.market listings.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
