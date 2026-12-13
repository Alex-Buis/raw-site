// Semaine de planning : du mercredi 8h au mercredi suivant 8h (heure de Paris).
export const DAYS = ['Mer', 'Jeu', 'Ven', 'Sam', 'Dim', 'Lun', 'Mar'];
export const LONG = ['Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche', 'Lundi', 'Mardi'];
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/** Date et heure "murales" à Paris, sous forme d'objet Date en UTC (pour les calculs de jours). */
export function parisNow(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(d).map((x) => [x.type, x.value]));
  return new Date(Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute));
}

const iso = (d) => d.toISOString().slice(0, 10);

/** Mercredi (UTC "mural") qui ouvre la semaine en cours. offset = +1 pour la semaine suivante. */
export function weekStart(offset = 0, now = new Date()) {
  const p = parisNow(now);
  const back = (p.getUTCDay() - 3 + 7) % 7; // jours depuis mercredi
  const d = new Date(Date.UTC(p.getUTCFullYear(), p.getUTCMonth(), p.getUTCDate() - back));
  if (back === 0 && p.getUTCHours() < 8) d.setUTCDate(d.getUTCDate() - 7);
  d.setUTCDate(d.getUTCDate() + offset * 7);
  return d;
}

export function weekId(offset = 0, now = new Date()) { return iso(weekStart(offset, now)); }

export function frDate(d) { return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; }

/** Libellés de dates des 7 jours de la semaine ("9 déc.", ...). */
export function weekDates(offset = 0, now = new Date()) {
  const s = weekStart(offset, now);
  return DAYS.map((_, i) => { const d = new Date(s); d.setUTCDate(s.getUTCDate() + i); return frDate(d); });
}

/** Index du jour courant dans la semaine (0 = mercredi), en tenant compte des soirées après minuit. */
export function todayIndex(now = new Date()) {
  const p = parisNow(now);
  const s = weekStart(0, now);
  const diff = Math.floor((Date.UTC(p.getUTCFullYear(), p.getUTCMonth(), p.getUTCDate()) - s.getTime()) / 86400000);
  return Math.max(0, Math.min(6, p.getUTCHours() < 4 ? diff - 1 : diff));
}

// Créneaux d'une demi-heure de 8h à 2h du matin : 36 cases.
export const SLOTS = (() => { const s = []; for (let t = 8; t < 26; t += 0.5) s.push(t); return s; })();
export const fmtH = (h) => { const hh = Math.floor(h) % 24; return hh + 'h' + (h % 1 ? '30' : ''); };

/** "0101…" <-> [false, true, …] */
export const decode = (s) => SLOTS.map((_, k) => (s || '')[k] === '1');
export const encode = (arr) => arr.map((v) => (v ? '1' : '0')).join('');

/** En-têtes courts du tableau : « Mer 16 », « Jeu 17 »… */
export function weekHeads(offset = 0, now = new Date()) {
  return weekDates(offset, now).map((d, i) => LONG[i].slice(0, 3) + ' ' + d.split(' ')[0]);
}
