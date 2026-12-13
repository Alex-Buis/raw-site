// Choix cookies : gardé 6 mois maximum, puis redemandé.
const KEY = 'raw-consent';
const MAX = 182 * 86400000;

export function getConsent() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY));
    if (!c || Date.now() - c.at > MAX) return null;
    return c.v;
  } catch { return null; }
}

export function setConsent(v) {
  if (v === null) localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, JSON.stringify({ v, at: Date.now() }));
  if (v) loadStats();
}

// Statistiques sans cookie (Umami), chargées seulement après accord.
export function loadStats() {
  const src = import.meta.env.VITE_UMAMI_SRC;
  const id = import.meta.env.VITE_UMAMI_ID;
  if (!src || !id || document.getElementById('umami')) return;
  const s = document.createElement('script');
  s.id = 'umami'; s.defer = true; s.src = src; s.dataset.websiteId = id;
  document.head.appendChild(s);
}
