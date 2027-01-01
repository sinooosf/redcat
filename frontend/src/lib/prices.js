import { prices } from '../content.js';

/** Returns "$100" or "15,000 DZD", or null when the price is not filled in yet. */
export function formatPrice(offerId, currency, kind, table = prices) {
  const n = table[offerId]?.[currency]?.[kind];
  if (typeof n !== 'number') return null;
  const text = n.toLocaleString('en-US');
  return currency === 'USD' ? `$${text}` : `${text} ${currency}`;
}
