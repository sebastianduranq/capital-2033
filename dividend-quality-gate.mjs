// Capital 2033: standalone dividend quality gate, 2026-12-21.
export function audit(events, conflicts = []) {
 const seen = new Set(), blocked = new Set(conflicts);
 return events.map(e => {
  const key = e.symbol + ':' + e.dividend_number;
  const errors = [];
  if (!e.symbol || !Number.isInteger(e.dividend_number)) errors.push('identity');
  if (seen.has(key)) errors.push('duplicate');
  seen.add(key);
  const validDate = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0,10) === d;
  if (!validDate(e.fx_date) || !validDate(e.payment_date) || e.fx_date > e.payment_date) errors.push('date');
  if (![e.original_amount_per_share,e.fx_clp_per_usd,e.clp_per_share].every(v=>Number.isFinite(v)&&v>0) || e.original_currency !== 'USD') errors.push('amount');
  const precision = e.published_precision_decimals ?? (String(e.clp_per_share).split('.')[1] || '').length;
  if (!Number.isInteger(precision)||precision<0||precision>12) errors.push('precision');
  else if (Math.abs(e.original_amount_per_share*e.fx_clp_per_usd-e.clp_per_share)>0.5*10**(-precision)+1e-10) errors.push('fx_mismatch');
  if (!/^https:\/\//.test(e.source || '') || !/^https:\/\//.test(e.payment_source || '')) errors.push('source');
  if (blocked.has(key)) errors.push('source_conflict');
  return {key,errors,eligible:errors.length===0};
 });
}
