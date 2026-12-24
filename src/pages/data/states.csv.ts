import type { APIRoute } from 'astro';
import { STATES } from '../../lib/states';

export const GET: APIRoute = () => {
  const cols = ['state', 'abbr', 'adultDentalVisitPct', 'adultDentalVisitYear', 'fluoridationPct', 'cwsPopulation', 'fluoridatedPopulation', 'allTeethLost65PlusPct', 'noTeethLost18to64Pct', 'childDentalVisitPct'] as const;
  const rows = STATES.map((s) => cols.map((c) => (c === 'state' ? `"${s[c]}"` : String(s[c]))).join(','));
  return new Response([cols.join(','), ...rows].join('\n') + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
