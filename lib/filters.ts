import type { Filters } from './search.ts';

// Query-string filters shared by the page and the JSON API. Bad numbers are ignored, not errors.
export function parseFilters(p: Record<string, string | undefined | null>): Filters {
  const max = Number(p.max);
  const limit = Number(p.limit);
  return {
    freeOnly: p.free === '1' || p.free === 'true',
    maxPerCallUsd: p.max && Number.isFinite(max) && max >= 0 ? max : undefined,
    category: p.category || undefined,
    limit: Number.isInteger(limit) && limit > 0 ? limit : undefined,
  };
}
