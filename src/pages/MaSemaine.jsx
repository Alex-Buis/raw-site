import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import View from '../views/MaSemaine.view.jsx';
import { put, remove, useWatch } from '../lib/db.js';
import { logout, useAuth } from '../lib/auth.jsx';
import { mergeChars, raidDay } from '../lib/planning.js';
import { CLASS_NAMES, ROLE_COLORS, roleOf } from '../lib/classes.js';
import { DAYS, LONG, SLOTS, fmtH, parisNow, todayIndex, weekDates, weekId, weekStart } from '../lib/week.js';
import { Area, Btn, Field, Input, S, Select } from '../components/ui.jsx';

const ranges = (arr) => {
  const out = []; let s = null;
  arr.forEach((v, k) => {
    if (v && s === null) s = k;
    if ((!v || k === arr.length - 1) && s !== null) { const e = v ? k + 1 : k; out.push(fmtH(SLOTS[s]) + '–' + fmtH(SLOTS[0] + e / 2)); s = null; }
  });
  return out;
};
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

export default function MaSemaine() {
  const { user, setUser } = useAuth();
  const nav = useNavigate();
  const w = weekId();
  const members = useWatch('members') || [];
  const charDocs = useWatch('chars') || [];
  const raidDocs = useWatch('planning/' + w + '/raid') || [];
  const pvpDocs = useWatch('planning/' + w + '/pvp') || [];
  const events = useWatch('events') || [];
  const absentDoc = useWatch('planning/' + w + '/absent/' + user.uid);
  const [prompt, setPrompt] = useState(null);

  useEffect(() => {
    const h = (e) => { e.preventDefault(); setPrompt(e); };
    window.addEventListener('beforeinstallprompt', h);
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, []);

  const me = members.find((m) => m.id === user.uid) || { name: user.name, rank: user.shown || user.rank };
  const raid = mergeChars(charDocs, raidDocs);
  const pvp = mergeChars(charDocs, pvpDocs);
  const mine = raid.filter((c) => c.owner === user.uid);
  const minePvp = pvp.filter((c) => c.owner === user.uid);
  const absent = (absentDoc && absentDoc.days) || [];
  const ti = todayIndex();
  const DATES = weekDates();
  const start = weekStart();
  const isoOf = (i) => { const d = new Date(start); d.setUTCDate(start.getUTCDate() + i); return d.toISOString().slice(0, 10); };

  let raids = 0, pvps = 0, halfHours = 0;
  const days = DAYS.map((_, i) => {
    const merged = SLOTS.map((__, k) => mine.some((c) => c.days[i][k]));
    const mergedPvp = SLOTS.map((__, k) => minePvp.some((c) => c.days[i][k]));
    halfHours += merged.filter(Boolean).length;
    const r = ranges(merged);
    const outings = [];
    const d = raidDay(raid, i);
    if (d.lvl > 0 && mine.some((c) => c.days[i][SLOTS.indexOf(d.best[0])])) {
      const ev = events.find((e) => e.date === isoOf(i) && e.cat === 'raid');
      outings.push({ kind: 'Raid', color: '#A78BFA', title: ev ? ev.t : 'Raid de guilde', sub: (d.lvl === 2 ? '2 groupes' : '1 groupe') + ' · ' + d.window });
      raids++;
    }
    const peak = SLOTS.map((__, k) => pvp.filter((c) => c.days[i][k]).length);
    const best = peak.reduce((b, n, k) => (n > peak[b] ? k : b), 0);
    if (peak[best] >= 5 && mergedPvp[best]) {
      const ev = events.find((e) => e.date === isoOf(i) && e.cat === 'pvp');
      outings.push({ kind: 'PvP', color: '#EE9A78', title: ev ? ev.t : 'Sortie Abysses', sub: peak[best] + ' joueurs dispo à ' + fmtH(SLOTS[best]) });
      pvps++;
    }
    const isAbs = absent.includes(i);
    return {
      day: LONG[i], date: DATES[i], today: i === ti, past: i < ti,
      dispo: isAbs ? 'Absent·e' : r.length ? r.join(', ') : (i >= ti ? 'À remplir' : '—'),
      dispoColor: isAbs ? '#A1A1AA' : r.length ? '#E7E7EA' : '#EE9A78',
      empty: !r.length && !isAbs && i >= ti,
      outings
    };
  });
  const todo = days.map((d, i) => (d.empty ? i : -1)).filter((i) => i >= 0);
  const role = roleOf(me.cls || 'Templar');
  const rc = ROLE_COLORS[role];
  const s = weekStart(); const e = new Date(s); e.setUTCDate(s.getUTCDate() + 6);

  // Anniversaires d'arrivée dans la guilde (jour et mois de joined)
  const now = parisNow();
  const md = now.toISOString().slice(5, 10);
  const party = members.filter((m) => m.joined && m.joined.slice(5, 10) === md && m.joined.slice(0, 4) < now.toISOString().slice(0, 4))
    .map((m) => { const n = now.getUTCFullYear() - +m.joined.slice(0, 4); return m.name + ' fête ses ' + n + (n > 1 ? ' ans' : ' an') + ' dans RAW aujourd’hui !'; });

  const v = {
    name: me.name || user.name,
    initial: (me.name || user.name || '?')[0].toUpperCase(),
    avatarStyle: 'width: 72px; height: 72px; border-radius: 999px; background: ' + rc[0] + '; border: 2px solid ' + rc[1] + '; color: ' + rc[1] + '; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 24px',
    sub: [me.cls, me.rank || user.shown || user.rank, me.ilvl ? "niveau d'objet " + me.ilvl : null, 'semaine du ' + s.getUTCDate() + ' au ' + e.getUTCDate() + ' ' + MONTHS[e.getUTCMonth()]].filter(Boolean).join(' · '),
    party: party.join(' '),
    missing: mine.length === 0 ? 'Ajoute ton perso dans Mon profil (clic sur ton pseudo)' : todo.length ? 'Il te reste ' + todo.map((i) => LONG[i].toLowerCase() + ' ' + DATES[i].split(' ')[0]).join(', ') + ' à remplir' : '',
    doneText: absent.length ? "C'est noté : absent·e " + absent.map((i) => LONG[i].toLowerCase()).join(', ') + '. Ton planning est complet pour la semaine.' : 'Ton planning est complet pour la semaine. Merci !',
    absent: () => put('planning/' + w + '/absent/' + user.uid, { owner: user.uid, days: [...new Set([...absent, ...todo])] }),
    stats: [
      { label: 'Sorties prévues', value: raids + pvps, color: '#C4B5FD' },
      { label: 'Raids', value: raids, color: '#F4F4F5' },
      { label: 'PvP', value: pvps, color: '#F4F4F5' },
      { label: 'Heures dispo', value: halfHours / 2 + ' h', color: '#4ADE80' }
    ],
    days,
    profile: (
      <Link to="/profil" style={{ ...S.card, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', textDecoration: 'none', color: '#F4F4F5', fontWeight: 700 }}>
        <span>Mon profil et mes persos <span style={{ display: 'block', fontWeight: 400, fontSize: 14, color: '#A1A1AA' }}>CP, mode de raid, fiche de la page Membres</span></span><span aria-hidden="true" style={{ color: '#C4B5FD' }}>→</span>
      </Link>
    ),
    canInstall: !!prompt,
    install: () => { prompt.prompt(); setPrompt(null); },
    download: () => {
      const data = { profil: members.find((m) => m.id === user.uid) || null, personnages: charDocs.filter((c) => c.owner === user.uid), planningRaid: raidDocs.filter((c) => c.owner === user.uid), planningPvP: pvpDocs.filter((c) => c.owner === user.uid), absences: absent };
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      a.download = 'mes-donnees-raw.json';
      a.click();
    },
    erase: async () => {
      if (!window.confirm('Supprimer ton profil, tes personnages et tes dispos ? Tu pourras te reconnecter plus tard, mais tout sera à refaire.')) return;
      for (const c of charDocs.filter((x) => x.owner === user.uid)) {
        await remove('planning/' + w + '/raid/' + c.id).catch(() => {});
        await remove('planning/' + w + '/pvp/' + c.id).catch(() => {});
        await remove('chars/' + c.id);
      }
      await remove('planning/' + w + '/absent/' + user.uid).catch(() => {});
      await remove('members/' + user.uid);
      await logout(setUser);
      nav('/');
    }
  };
  return <View v={v} />;
}
