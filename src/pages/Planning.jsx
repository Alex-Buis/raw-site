import { useEffect, useState } from 'react';
import View from '../views/Planning.view.jsx';
import '../views/Planning.css';
import { put, useWatch } from '../lib/db.js';
import { isOfficer } from '../lib/auth.jsx';
import { usePlanning } from '../lib/usePlanning.js';
import { inMode, raidDay } from '../lib/planning.js';
import { DAYS, LONG, SLOTS, fmtH, weekDates, weekStart, weekHeads } from '../lib/week.js';
import { formatCp } from '../lib/cp.js';
import { ROLE_COLORS, roleOf } from '../lib/classes.js';

const MODE = { N: 'Normal', H: 'Hard', NH: 'Normal + Hard', '0': 'Aucun (hors raid)' };
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

export function weekText() {
  const s = weekStart(0);
  const e = new Date(s); e.setUTCDate(s.getUTCDate() + 6);
  const n = new Date(s); n.setUTCDate(s.getUTCDate() + 7);
  const d = (x) => x.getUTCDate() + (x.getUTCDate() === 1 ? 'er' : '');
  const sameMonth = s.getUTCMonth() === e.getUTCMonth();
  return 'Semaine du mercredi ' + d(s) + (sameMonth ? '' : ' ' + MONTHS[s.getUTCMonth()]) + ' au mardi ' + d(e) + ' ' + MONTHS[e.getUTCMonth()]
    + '. Remise à zéro automatique mercredi ' + d(n) + ' ' + MONTHS[n.getUTCMonth()] + ' à 8h.';
}

const ranges = (arr) => {
  const out = []; let s = null;
  arr.forEach((v, k) => {
    if (v && s === null) s = k;
    if ((!v || k === arr.length - 1) && s !== null) { const e = v ? k + 1 : k; out.push(fmtH(SLOTS[s]) + '–' + fmtH(SLOTS[0] + e / 2)); s = null; }
  });
  return out;
};

/** Grille d'édition des dispos (partagée avec le PvP). */
export function buildGrid(P, ed, paint, setPaint) {
  const DATES = weekDates();
  const cell = (on) => 'flex: 1 1 0; min-width: 22px; height: 38px; border: none; border-radius: 4px; padding: 0; ' + (on ? 'background: #A78BFA' : 'background: #222228');
  if (!ed) return [];
  const btn = (on) => ({ minHeight: '36px', padding: '0 10px', borderRadius: '8px', border: '1px solid ' + (on ? '#A78BFA' : '#3C3C45'), background: on ? '#261F3D' : 'transparent', color: on ? '#E9E3FF' : '#C4C4CC', fontSize: '12px', fontWeight: '600' });
  return DAYS.map((_, i) => {
    const span = (a, b) => [SLOTS.indexOf(a), SLOTS.indexOf(b)];
    const isOn = ([a, b]) => ed.days[i].slice(a, b + 1).every(Boolean);
    const toggle = (r) => () => P.setSlots(ed.id, i, r[0], r[1], !isOn(r));
    const AM = span(9, 11.5), PM = span(14, 17.5), EV = span(20.5, 23.5);
    return {
    day: LONG[i], date: DATES[i],
    summary: ranges(ed.days[i]).join(', ') || 'Absent',
    all: toggle(EV), allOn: isOn(EV) ? 'true' : 'false', allStyle: btn(isOn(EV)),
    amOn: isOn(AM) ? 'true' : 'false', amStyle: btn(isOn(AM)), pmOn: isOn(PM) ? 'true' : 'false', pmStyle: btn(isOn(PM)),
    clear: () => P.setSlots(ed.id, i, 0, SLOTS.length - 1, false),
    am: toggle(AM),
    pm: toggle(PM),
    amLabel: 'Matin 9h–12h le ' + LONG[i].toLowerCase(),
    pmLabel: 'Après-midi 14h–18h le ' + LONG[i].toLowerCase(),
    copy: () => { const src = ed.days[i].slice(); P.setDays(ed.id, ed.days.map(() => src.slice())); },
    copyLabel: 'Copier le ' + LONG[i].toLowerCase() + ' sur tous les soirs',
    allLabel: 'Soirée 20h30–0h le ' + LONG[i].toLowerCase(),
    clearLabel: 'Effacer le ' + LONG[i].toLowerCase(),
    cells: ed.days[i].map((on, k) => ({
      style: cell(on), pressed: on ? 'true' : 'false', t: fmtH(SLOTS[k]), aria: LONG[i] + ' ' + fmtH(SLOTS[k]) + ' à ' + fmtH(SLOTS[k] + 0.5),
      down: (e) => { e.preventDefault(); const val = !on; setPaint(val); P.setSlots(ed.id, i, k, k, val); },
      enter: () => { if (paint !== null) P.setSlots(ed.id, i, k, k, paint); },
      key: (e) => { if (e.detail === 0) P.setSlots(ed.id, i, k, k, !on); }
    }))
    };
  });
}

export function buildRows(P, ed, setEdit, dim) {
  // Ordre : actifs (les miens d'abord), puis grisés (mode « Aucun » ou hors du mode choisi), puis à réclamer.
  const group = (c) => (c.owner === 'import' ? 3 : dim(c) ? 2 : P.user && c.owner === P.user.uid ? 0 : 1);
  const list = [...P.chars].sort((a, b) => group(a) - group(b) || a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }));
  return list.map((c) => {
    const role = roleOf(c.cls);
    const editing = ed && c.id === ed.id;
    return {
      name: c.name, sub: c.cls + ' · ' + formatCp(c.cp) + ' CP · ' + (MODE[c.mode] || 'Normal + Hard'), role,
      canEdit: P.canEdit(c),
      claim: c.owner === 'import' && P.user ? () => P.updateChar(c, { owner: P.user.uid }) : null,
      roleStyle: 'display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 13px; font-weight: 600; background: ' + ROLE_COLORS[role][0] + '; color: ' + ROLE_COLORS[role][1],
      rowStyle: (dim(c) ? 'opacity: 0.45' : 'opacity: 1') + (editing ? '; background: #201B33' : ''),
      remove: () => P.removeChar(c),
      removeLabel: 'Retirer ' + c.name,
      edit: () => setEdit(c.id),
      editLabel: 'Modifier les dispos de ' + c.name,
      editStyle: 'min-height: 44px; padding: 0 12px; border-radius: 8px; font-size: 13px; font-weight: 600; ' + (editing ? 'border: 1px solid #A78BFA; background: #A78BFA; color: #0E0E11' : 'border: 1px solid #3C3C45; background: transparent; color: #E7E7EA'),
      editText: editing ? 'En cours' : 'Modifier',
      days: c.days.map((arr) => { const r = ranges(arr); return { text: r.join(' ') || '—', style: 'font-size: 13px; font-weight: 600; ' + (r.length ? 'color: #C4B5FD' : 'color: #8E8E98') }; })
    };
  });
}

export function usePaint() {
  const [paint, setPaint] = useState(null);
  useEffect(() => {
    const stop = () => setPaint(null);
    window.addEventListener('mouseup', stop);
    return () => window.removeEventListener('mouseup', stop);
  }, []);
  return [paint, setPaint];
}

export function savedStyleOf(sv) {
  return sv ? 'display: inline-flex; align-items: center; gap: 6px; color: #4ADE80; font-size: 14px; font-weight: 600; animation: ' + (sv % 2 ? 'savedA' : 'savedB') + ' 1.8s ease-out both' : 'display: none';
}

export function addHandler(P, setEdit) {
  return async (e) => {
    e.preventDefault();
    const f = e.currentTarget.elements;
    const name = f.pname.value.trim();
    if (!name) return;
    const form = e.currentTarget;
    const id = await P.addChar({ name, cls: f.pcls.value, cp: f.pcp.value, mode: f.pmode ? f.pmode.value : 'NH' });
    setEdit(id);
    form.reset();
  };
}

export default function Planning() {
  const P = usePlanning('raid');
  const notify = useWatch('settings/raidNotify') || { on: true, at: '18h' };
  const [mode, setMode] = useState('N');
  const [edit, setEdit] = useState(null);
  const [paint, setPaint] = usePaint();
  const DATES = weekDates();
  const officer = isOfficer(P.user);

  const ed = P.chars.find((c) => c.id === edit) || P.chars.find((c) => c.owner === P.user?.uid) || null;
  const ROLEC = { Templar: '#7FB2E5', Chanter: '#9BD39B', Cleric: '#9BD39B', DPS: '#EE9A78' };

  // Clignotement calé sur l'horloge : toutes les cases manquantes restent synchronisées, même après une modif.
  const sync = (-(performance.now() % 1600) / 1000).toFixed(3);
  const recap = DAYS.map((_, i) => {
    const d = raidDay(P.chars, i, mode);
    // Créneau affiché : celui qui forme le plus de groupes ce jour-là (à égalité : le plus de monde, puis le plus proche de 21h).
    const tot = (s) => s.n.Templar + s.n.Chanter + s.n.Cleric + s.n.DPS;
    const ref = d.at.reduce((b, s) => (s.g > b.g || (s.g === b.g && (tot(s) > tot(b) || (tot(s) === tot(b) && Math.abs(s.t - 21) < Math.abs(b.t - 21)))) ? s : b), d.at[SLOTS.indexOf(21)]);
    const at = fmtH(ref.t);
    const empty = tot(ref) === 0;
    const need = (k, per) => Math.max(0, per * (ref.g + 1) - ref.n[k]);
    const miss = [['Templar', need('Templar', 1)], ['Chanter', need('Chanter', 1)], ['Cleric', need('Cleric', 1)], ['DPS', need('DPS', 2)]].filter((x) => x[1] > 0).map((x) => x[1] + ' ' + x[0]);
    const pip = (k, gi, idx) => {
      const have = k === 'DPS' ? ref.n.DPS > gi * 2 + idx : ref.n[k] > gi;
      const c = ROLEC[k];
      return {
        label: k === 'DPS' ? 'DPS' : k.slice(0, 3), title: (have ? '' : 'Manque : ') + k + ' groupe ' + (gi ? 'B' : 'A'),
        style: 'flex: 1 1 0; min-width: 0; height: 26px; border-radius: 6px; font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center; ' + (have ? 'background: ' + c + '; color: #0E0E11; animation: pipin .45s cubic-bezier(.3,1.6,.5,1) both; animation-delay: ' + ((gi * 5 + idx + ['Templar', 'Chanter', 'Cleric', 'DPS'].indexOf(k)) * 0.05).toFixed(2) + 's' : 'background: transparent; color: ' + c + '; border: 1px dashed ' + c + '; animation: pipmiss 1.6s ease-in-out infinite; animation-delay: ' + sync + 's')
      };
    };
    const grp = (gi) => ({ name: 'Groupe ' + (gi ? 'B' : 'A'), pips: [pip('Templar', gi, 0), pip('Chanter', gi, 0), pip('Cleric', gi, 0), pip('DPS', gi, 0), pip('DPS', gi, 1)] });
    const lvl = d.lvl;
    return {
      day: LONG[i], date: DATES[i], groups: [grp(0), grp(1)],
      status: lvl === 2 ? '2 groupes complets' : lvl === 1 ? '1 groupe complet' : 'Incomplet',
      window: d.window,
      groupsLabel: empty ? 'Groupes' : 'Groupes à ' + at + ' (meilleur créneau)',
      missing: empty ? 'Personne de dispo ce jour pour le moment.' : ref.g >= 2 ? 'Deux groupes prêts à ' + at : ref.g === 1 ? 'À ' + at + ', pour un 2e groupe : ' + miss.join(', ') : 'À ' + at + ', manque : ' + miss.join(', '),
      bars: d.at.map((s) => ({ style: 'flex: 1 1 0; height: 12px; border-radius: 1px; background: ' + (s.g >= 2 ? '#4ADE80' : s.g === 1 ? '#A78BFA' : '#2C2C33') })),
      cardStyle: 'border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 10px; background: #17171B; border: 1px solid ' + (lvl === 2 ? '#3F9E62' : lvl === 1 ? '#6D5BB0' : '#2A2A31'),
      badgeStyle: 'align-self: flex-start; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; ' + (lvl === 2 ? 'background: #22392A; color: #9BD39B' : lvl === 1 ? 'background: #2E2545; color: #A78BFA' : 'background: #222228; color: #A1A1AA')
    };
  });

  const modeBtn = (m, l) => ({
    label: l, pressed: mode === m ? 'true' : 'false', pick: () => setMode(m),
    style: 'min-height: 44px; padding: 0 18px; border-radius: 8px; border: none; font-size: 14px; font-weight: 600; ' + (mode === m ? 'background: #A78BFA; color: #0E0E11' : 'background: transparent; color: #E7E7EA')
  });
  const firstFull = recap.find((r) => r.status === '2 groupes complets');
  const setNotify = (data) => { const { id, ...rest } = notify; return put('settings/raidNotify', { ...rest, ...data }); };

  const v = {
    heads: weekHeads(),
    weekText: weekText(),
    savedStyle: savedStyleOf(P.saved),
    canNotify: officer,
    notifyOn: notify.on, notifyOff: !notify.on,
    notifyPressed: notify.on ? 'true' : 'false',
    notifyToggle: () => setNotify({ on: !notify.on }),
    switchStyle: 'width: 52px; height: 30px; border-radius: 999px; border: none; padding: 3px; display: flex; ' + (notify.on ? 'background: #4ADE80; justify-content: flex-end' : 'background: #3C3C45; justify-content: flex-start') + (officer ? '' : '; cursor: not-allowed; opacity: .8'),
    notifyTimes: ['12h', '18h', '20h'].map((t) => ({
      label: 'Envoi à ' + t, pressed: notify.at === t ? 'true' : 'false', pick: () => setNotify({ at: t }),
      style: 'min-height: 40px; padding: 0 14px; border-radius: 8px; font-size: 13px; font-weight: 600; ' + (notify.at === t ? 'border: 1px solid #A78BFA; background: #261F3D; color: #C4B5FD' : 'border: 1px solid #3C3C45; background: transparent; color: #C4C4CC')
    })),
    previewDay: firstFull ? firstFull.day + ' ' + firstFull.date : 'Aucun soir',
    previewText: firstFull ? 'Raid confirmé : 2 groupes complets ' + firstFull.window + '. Rendez-vous sur le vocal 10 min avant.' : 'Pas encore de soir complet cette semaine.',
    notifyAt: notify.at,
    recap,
    rows: buildRows(P, ed, setEdit, (c) => !inMode(c, mode)),
    grid: buildGrid(P, ed && P.canEdit(ed) ? ed : null, paint, setPaint),
    count: P.chars.length,
    edName: ed ? ed.name : '', hasEd: !!ed && P.canEdit(ed),
    hours: [8, 10, 12, 14, 16, 18, 20, 22, 0].map((h) => ({ h: h + 'h' })),
    stopPaint: () => setPaint(null),
    modes: [modeBtn('N', 'Normal'), modeBtn('H', 'Hard')],
    fullDays: recap.filter((r) => r.status === '2 groupes complets').length,
    add: addHandler(P, setEdit)
  };
  return <View v={v} />;
}
