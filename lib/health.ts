import type { Light } from './search.ts';

export const LIGHT_LABEL: Record<Light, string> = {
  green: 'Healthy',
  amber: 'Check first',
  red: 'Likely down or abandoned',
  unknown: 'Not enough data yet',
};

export const LIGHT_COLOR: Record<Light, string> = { green: '#15803d', amber: '#b45309', red: '#b91c1c', unknown: '#6b7280' };
