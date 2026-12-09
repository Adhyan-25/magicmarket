import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'MagicMarket: find the right API in plain English',
  description: 'Search API.market listings by what you want to do, ranked by relevance, usage and health. Unofficial prototype.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <a href="/" className="brand">MagicMarket</a>
          <span className="note">Unofficial prototype, not affiliated with API.market</span>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
