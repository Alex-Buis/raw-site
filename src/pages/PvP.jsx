import { useState } from 'react';
import View from '../views/PvP.view.jsx';
import '../views/PvP.css';
import { usePlanning } from '../lib/usePlanning.js';
import { DAYS, LONG, SLOTS, fmtH, weekDates, weekHeads } from '../lib/week.js';
import { addHandler, buildGrid, buildRows, savedStyleOf, usePaint } from './Planning.jsx';

const ACT = { abyss: { need: 5, name: 'Sortie Abysses', unit: 'groupe' }, bg: { need: 10, name: 'Champ de bataille 10v10', unit: 'équipe' } };

export default function PvP() {
  const P = usePlanning('pvp');
  const [act, setAct] = useState('abyss');
  const [edit, setEdit] = useState(null);
  const [paint, setPaint] = usePaint();
  const DATES = weekDates();
  const a = ACT[act];
  const ed = P.chars.find((c) => c.id === edit) || P.chars.find((c) => c.owner === P.user?.uid) || null;

  const recap = DAYS.map((_, i) => {
    const at = SLOTS.map((t, k) => { let n = 0; P.chars.forEach((c) => { if (c.days[i][k]) n++; }); return { t, n, g: Math.floor(n / a.need) }; });
    const win = (min) => { let best = null, cur = null; at.forEach((s) => { if (s.g >= min) { cur = cur ? [cur[0], s.t + 0.5] : [s.t, s.t + 0.5]; if (!best || cur[1] - cur[0] > best[1] - best[0]) best = cur; } else cur = null; }); return best; };
    const w2 = win(2), w1 = win(1);
    const peak = Math.max(...at.map((s) => s.n));
    const lvl = w2 ? 2 : w1 ? 1 : 0;
    return {
      day: LONG[i], date: DATES[i],
      status: lvl === 2 ? '2 ' + a.unit + 's' : lvl === 1 ? '1 ' + a.unit : 'Pas assez',
      window: lvl === 2 ? 'de ' + fmtH(w2[0]) + ' à ' + fmtH(w2[1]) : lvl === 1 ? 'de ' + fmtH(w1[0]) + ' à ' + fmtH(w1[1]) : 'aucun créneau',
      missing: 'Au plus fort : ' + peak + (peak > 1 ? ' joueurs dispo' : ' joueur dispo'),
      bars: at.map((s) => ({ style: 'flex: 1 1 0; height: 12px; border-radius: 1px; background: ' + (s.g >= 2 ? '#4ADE80' : s.g === 1 ? '#A78BFA' : '#2C2C33') })),
      cardStyle: 'border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 10px; background: #17171B; border: 1px solid ' + (lvl === 2 ? '#3F9E62' : lvl === 1 ? '#6D5BB0' : '#2A2A31'),
      badgeStyle: 'align-self: flex-start; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; ' + (lvl === 2 ? 'background: #22392A; color: #9BD39B' : lvl === 1 ? 'background: #2E2545; color: #A78BFA' : 'background: #222228; color: #A1A1AA')
    };
  });
  const actBtn = (m, l) => ({
    label: l, pressed: act === m ? 'true' : 'false', pick: () => setAct(m),
    style: 'min-height: 44px; padding: 0 18px; border-radius: 8px; border: none; font-size: 14px; font-weight: 600; ' + (act === m ? 'background: #A78BFA; color: #0E0E11' : 'background: transparent; color: #E7E7EA')
  });
  const v = {
    heads: weekHeads(),
    savedStyle: savedStyleOf(P.saved),
    acts: [actBtn('abyss', 'Abysses · groupes de 5'), actBtn('bg', 'Champ de bataille 10v10')], actName: a.name, actNeed: a.need, unit: a.unit,
    recap,
    rows: buildRows(P, ed, setEdit, () => false),
    grid: buildGrid(P, ed && P.canEdit(ed) ? ed : null, paint, setPaint),
    count: P.chars.length,
    edName: ed ? ed.name : '', hasEd: !!ed && P.canEdit(ed),
    hours: [8, 10, 12, 14, 16, 18, 20, 22, 0].map((h) => ({ h: h + 'h' })),
    stopPaint: () => setPaint(null),
    add: addHandler(P, setEdit)
  };
  return <View v={v} />;
}
