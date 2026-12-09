// API.market's public Uptime Kuma page (status.api.market). Free to read, no key needed.
export const STATUS_BASE = 'https://status.api.market/api/status-page';

export type MonitorRow = { monitor_id: number; name: string; up_24h: number | null; last_status: number | null; last_at: string | null };

type Dash = { publicGroupList?: { monitorList?: { id: number; name: string }[] }[] };
type Beats = {
  heartbeatList?: Record<string, { status: number; time: string }[]>;
  uptimeList?: Record<string, number>;
};

// Kuma statuses: 0 down, 1 up, 2 pending, 3 maintenance. Heartbeat times are UTC without a zone.
export function parseKuma(dash: Dash, beats: Beats): MonitorRow[] {
  const monitors = (dash.publicGroupList ?? []).flatMap((g) => g.monitorList ?? []);
  return monitors.map((m) => {
    const list = beats.heartbeatList?.[String(m.id)] ?? [];
    const last = list.reduce<(typeof list)[number] | null>((a, b) => (!a || b.time > a.time ? b : a), null);
    return {
      monitor_id: m.id,
      name: m.name,
      up_24h: beats.uptimeList?.[`${m.id}_24`] ?? null,
      last_status: last?.status ?? null,
      last_at: last ? `${last.time.replace(' ', 'T')}Z` : null,
    };
  });
}
