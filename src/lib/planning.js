// Calculs du planning (partagés entre le site et les fonctions serveur).
import { SLOTS, decode, fmtH } from './week.js';
import { slotOf } from './classes.js';

/** Personnages (collection chars) + dispos de la semaine, jours décodés en tableaux de booléens. */
export function mergeChars(chars, weekDocs) {
  const byId = Object.fromEntries((weekDocs || []).map((d) => [d.id, d]));
  return (chars || []).map((c) => {
    const w = byId[c.id];
    return { ...c, days: [0, 1, 2, 3, 4, 5, 6].map((i) => decode(((w && w.days) || [])[i])) };
  });
}

export const inMode = (c, mode) => !mode || (c.mode || 'NH').indexOf(mode) >= 0;

/** Pour un jour : nombre de joueurs par place, et nombre de groupes complets possibles, créneau par créneau. */
export function raidDay(chars, i, mode) {
  const at = SLOTS.map((t, k) => {
    const n = { Templar: 0, Chanter: 0, Cleric: 0, DPS: 0 };
    chars.forEach((c) => { if (c.days[i][k] && inMode(c, mode)) n[slotOf(c.cls)]++; });
    return { t, n, g: Math.min(n.Templar, n.Chanter, n.Cleric, Math.floor(n.DPS / 2)) };
  });
  const win = (min) => {
    let best = null, cur = null;
    at.forEach((s) => {
      if (s.g >= min) { cur = cur ? [cur[0], s.t + 0.5] : [s.t, s.t + 0.5]; if (!best || cur[1] - cur[0] > best[1] - best[0]) best = cur; } else cur = null;
    });
    return best;
  };
  const w2 = win(2), w1 = win(1);
  const ref = at[SLOTS.indexOf(21)];
  const lvl = w2 ? 2 : w1 ? 1 : 0;
  const best = lvl === 2 ? w2 : lvl === 1 ? w1 : null;
  return { at, w1, w2, ref, lvl, best, window: best ? 'de ' + fmtH(best[0]) + ' à ' + fmtH(best[1]) : 'aucun créneau' };
}

/** Joueurs disponibles ce jour-là, en soirée (à partir de 18h). */
export function eveningCount(chars, i) {
  const from = SLOTS.indexOf(18);
  return chars.filter((c) => c.days[i].some((v, k) => v && k >= from)).length;
}
