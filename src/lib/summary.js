// Chiffres publics de l'accueil, calculés à partir du planning (sans exposer qui est dispo).
import { CLASSES, DEFAULT_TARGETS } from './classes.js';
import { ROSTER } from './roster.js';
import { eveningCount, mergeChars, raidDay } from './planning.js';
import { LONG, fmtH, todayIndex, weekStart } from './week.js';

export function summarize({ members = [], chars: charDocs = [], raid = [], pvp = [], events = [], stats = null, targets = null, now = new Date() }) {
  const chars = mergeChars(charDocs, raid);
  const pvpChars = mergeChars(charDocs, pvp);
  const ti = todayIndex(now);
  const days = [0, 1, 2, 3, 4, 5, 6].map((i) => raidDay(chars, i));
  const start = weekStart(0, now);
  const dateOf = (i) => { const d = new Date(start); d.setUTCDate(start.getUTCDate() + i); return d; };
  const isoOf = (i) => dateOf(i).toISOString().slice(0, 10);

  let next = null;
  for (let i = ti; i < 7; i++) {
    const d = days[i];
    if (d.lvl > 0) {
      const t = d.best[0];
      const k = d.at.findIndex((s) => s.t === t);
      const ev = events.find((e) => e.date === isoOf(i) && e.cat === 'raid');
      next = {
        when: LONG[i] + ' ' + dateOf(i).getUTCDate() + ' · ' + fmtH(t).replace(/h$/, 'h00'),
        what: (ev ? ev.t.replace(/ · \d+h\d*$/, '') : 'Raid de guilde') + (d.lvl === 2 ? ' · Groupes A et B' : ' · Groupe A'),
        lvl: d.lvl,
        tank: d.at[k].n.Templar, support: d.at[k].n.Chanter + d.at[k].n.Cleric, dps: d.at[k].n.DPS
      };
      break;
    }
  }
  const tg = { ...DEFAULT_TARGETS, ...(targets || {}) };
  return {
    memberCount: members.length,
    tonight: eveningCount(chars, ti),
    tonightGroups: days[ti].ref.g,
    fullNights: days.filter((d) => d.lvl === 2).length,
    pvpPlayers: pvpChars.filter((c) => c.days.some((d) => d.some(Boolean))).length,
    next,
    ludra: (stats && stats.ludra) || 0,
    classes: classCounts(charDocs, tg),
    maxLevel: maxLevelCount(charDocs),
    ...averageCp(charDocs)
  };
}

/** Effectifs par classe : un perso compte pour sa classe (alts compris). Avant l'import, la liste relevée en jeu. */
export function classCounts(charDocs = [], targets = null) {
  const tg = { ...DEFAULT_TARGETS, ...(targets || {}) };
  const list = charDocs.length ? charDocs : ROSTER;
  const counts = {};
  list.forEach((c) => { counts[c.cls] = (counts[c.cls] || 0) + 1; });
  return CLASSES.map((c) => ({ name: c.name, count: counts[c.name] || 0, target: tg[c.name] ?? 0 }));
}

/** Nombre de persos au niveau max (45), d'après le niveau enregistré ou la liste de Légion. */
export function maxLevelCount(charDocs = []) {
  const lvl = Object.fromEntries(ROSTER.map((r) => [r.name.toLowerCase(), r.lvl]));
  const list = charDocs.length ? charDocs : ROSTER;
  return list.filter((c) => (+c.lvl || lvl[(c.name || '').toLowerCase()] || 0) >= 45).length;
}

/** CP moyen des persos dont le CP est renseigné (« 48 200 », « 180k »…). */
export function averageCp(charDocs = []) {
  const vals = charDocs.map((c) => {
    const t = String(c.cp || '').toLowerCase().replace(/\s|\u202f/g, '').replace(',', '.');
    const n = parseFloat(t);
    if (!isFinite(n) || n <= 0) return 0;
    return t.endsWith('k') ? n * 1000 : n;
  }).filter((n) => n > 0);
  return { cpAvg: vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0, cpCount: vals.length };
}
