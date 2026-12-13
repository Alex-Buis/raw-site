// CP saisi de façons différentes (« 222 », « 248 500 », « 246K », « 248.5k ») : une seule lecture et un seul affichage.
/** Valeur numérique du CP, 0 si vide ou illisible. Un nombre < 1000 est compris en milliers (222 → 222 000). */
export function parseCp(raw) {
  let t = String(raw ?? '').toLowerCase().replace(/[\s  ]/g, '');
  if (!t || t === '—' || t === '-') return 0;
  const k = t.endsWith('k');
  if (k) t = t.slice(0, -1);
  // « 248.500 » ou « 248,500 » = séparateur de milliers ; « 248,5 » ou « 248.5 » = décimale.
  t = /^\d{1,3}([.,]\d{3})+$/.test(t) ? t.replace(/[.,]/g, '') : t.replace(',', '.');
  let n = parseFloat(t);
  if (!isFinite(n) || n <= 0) return 0;
  if (k || n < 1000) n *= 1000;
  return Math.round(n);
}
/** Affichage commun : « 248 500 ». */
export function formatCp(raw) {
  const n = typeof raw === 'number' ? raw : parseCp(raw);
  return n ? n.toLocaleString('fr-FR').replace(/[  ]/g, ' ') : '—';
}
