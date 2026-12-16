const KEY = 'redcat:visit-counted';
const BASE = import.meta.env.VITE_API_URL || '';

/** Counts one visit per browser session. Anonymous: the server stores only a timestamp. */
export function trackVisit() {
  try {
    if (sessionStorage.getItem(KEY) === '1') return;
    sessionStorage.setItem(KEY, '1');
  } catch { /* private mode: count it, worst case it counts twice */ }
  try {
    fetch(`${BASE}/api/visit`, { method: 'POST', keepalive: true }).catch(() => {});
  } catch { /* never let analytics break the page */ }
}
