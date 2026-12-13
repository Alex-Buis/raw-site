import { useEffect, useMemo, useRef, useState } from 'react';
import View from '../views/Main.view.jsx';
import '../views/Main.css';
import { isDemo, useWatch } from '../lib/db.js';
import { summarize, classCounts } from '../lib/summary.js';
import { CLASSES, ROLE_COLORS } from '../lib/classes.js';
import { CLASS_ICONS } from '../lib/classIcons.jsx';
import { weekId } from '../lib/week.js';
import { frDateIso, sortByDateDesc } from '../lib/format.js';

/** Chiffres de l'accueil : calculés en local en démo, sinon par la fonction serveur /api/summary. */
function useSummary() {
  const [remote, setRemote] = useState(null);
  const w = weekId();
  const members = useWatch(isDemo ? 'members' : null);
  const chars = useWatch(isDemo ? 'chars' : null);
  const raid = useWatch(isDemo ? 'planning/' + w + '/raid' : null);
  const pvp = useWatch(isDemo ? 'planning/' + w + '/pvp' : null);
  const events = useWatch(isDemo ? 'events' : null);
  const stats = useWatch(isDemo ? 'settings/stats' : null);
  const targets = useWatch(isDemo ? 'settings/targets' : null);
  useEffect(() => {
    if (isDemo) return;
    fetch('/api/summary').then((r) => (r.ok ? r.json() : null)).then(setRemote).catch(() => setRemote(null));
  }, []);
  return useMemo(() => {
    if (!isDemo) return remote;
    if (!members || !raid || !chars) return null;
    return summarize({ members, chars, raid, pvp: pvp || [], events: events || [], stats, targets });
  }, [remote, members, chars, raid, pvp, events, stats, targets]);
}

export default function Home() {
  const [k, setK] = useState(0);
  const [broken, setBroken] = useState(false);
  const t = useRef(0);
  const raf = useRef(0);
  useEffect(() => () => { clearTimeout(t.current); cancelAnimationFrame(raf.current); }, []);

  const sum = useSummary();
  const posts = useWatch('posts');

  const v = {
    wordMode: broken ? 'break' : k === 0 ? 'A' : k % 2 ? 'B' : 'C',
    smash: () => {
      if (broken) return;
      setBroken(true);
      clearTimeout(t.current);
      t.current = setTimeout(() => { setBroken(false); setK((x) => x + 1); }, 1000);
    },
    hover: (e) => {
      const el = e.currentTarget, x = e.clientX, y = e.clientY;
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (((x - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty('--my', (((y - r.top) / r.height) * 2 - 1).toFixed(3));
        el.querySelectorAll('.rn').forEach((n) => {
          const b = n.getBoundingClientRect();
          n.classList.toggle('hot', Math.hypot(b.left + b.width / 2 - x, b.top + b.height / 2 - y) < 110);
        });
      });
    },
    unhover: (e) => {
      const el = e.currentTarget;
      cancelAnimationFrame(raf.current);
      el.style.setProperty('--mx', '0');
      el.style.setProperty('--my', '0');
      el.querySelectorAll('.rn.hot').forEach((n) => n.classList.remove('hot'));
    }
  };

  const s = sum || { memberCount: '—', tonight: '—', tonightGroups: 0, fullNights: '—', pvpPlayers: 0, next: null, ludra: '—', classes: classCounts() };
  const nx = s.next;
  v.next = nx ? {
    when: nx.when, what: nx.what, badge: nx.lvl === 2 ? '2 groupes complets' : '1 groupe complet',
    badgeStyle: 'font-size: 13px; padding: 5px 12px; border-radius: 999px; font-weight: 700; ' + (nx.lvl === 2 ? 'background: #1A3324; color: #4ADE80' : 'background: #2E2545; color: #A78BFA'),
    tank: nx.tank, support: nx.support, dps: nx.dps
  } : {
    when: 'À organiser', what: 'Aucun groupe complet pour l’instant cette semaine', badge: 'Planning ouvert',
    badgeStyle: 'font-size: 13px; padding: 5px 12px; border-radius: 999px; font-weight: 700; background: #222228; color: #A1A1AA',
    tank: '—', support: '—', dps: '—'
  };
  v.tonight = s.tonight;
  v.tonightLabel = s.tonight === 1 ? 'joueur dispo ce soir' : 'joueurs dispo ce soir';
  v.tonightSub = s.tonightGroups >= 2 ? '2 groupes possibles ce soir' : s.tonightGroups === 1 ? '1 groupe possible ce soir' : 'Pas encore de groupe complet ce soir';
  v.fullNights = s.fullNights;
  v.fullNightsLabel = s.fullNights === 1 ? 'soir à 2 groupes cette semaine' : 'soirs à 2 groupes cette semaine';
  v.pvpSub = s.pvpPlayers + (s.pvpPlayers > 1 ? ' joueurs inscrits en PvP' : ' joueur inscrit en PvP');
  v.ludra = s.ludra;
  v.memberCount = s.memberCount;
  // Bandeau de chiffres : ceux du planning seulement quand ils ne sont pas à 0, complétés par des chiffres de la Légion.
  {
    const persos = s.classes.reduce((n, c) => n + c.count, 0);
    const present = s.classes.filter((c) => c.count > 0);
    const absent = s.classes.filter((c) => c.count === 0).map((c) => c.name);
    const pl = (n, one, many) => (n > 1 ? many : one);
    const list = [];
    if (s.tonight > 0) list.push({ value: s.tonight, label: pl(s.tonight, 'joueur dispo ce soir', 'joueurs dispo ce soir'), sub: s.tonightGroups > 0 ? s.tonightGroups + pl(s.tonightGroups, ' groupe complet possible', ' groupes complets possibles') : 'Pas encore de groupe complet', color: '#4ADE80' });
    if (s.fullNights > 0) list.push({ value: s.fullNights, label: pl(s.fullNights, 'soir à 2 groupes cette semaine', 'soirs à 2 groupes cette semaine'), sub: s.pvpPlayers > 0 ? s.pvpPlayers + pl(s.pvpPlayers, ' joueur inscrit en PvP', ' joueurs inscrits en PvP') : 'Raid à 10 possible', color: '#C4B5FD' });
    if (+s.ludra > 0) list.push({ value: s.ludra, label: pl(+s.ludra, 'fois Ludra vaincu', 'fois Ludra vaincu'), sub: "depuis l'ouverture du sanctuaire", color: '#C4B5FD' });
    list.push({ value: present.length + '/' + s.classes.length, label: 'classes représentées', sub: absent.length ? 'On cherche : ' + absent.join(', ') : 'Toutes les classes sont là', color: '#C4B5FD' });
    const by = Object.fromEntries(s.classes.map((c) => [c.name, c.count]));
    const dps = persos - (by.Templar || 0) - (by.Chanter || 0) - (by.Cleric || 0);
    const teams = Math.min(by.Templar || 0, by.Chanter || 0, by.Cleric || 0, Math.floor(dps / 2));
    if (teams > 0) list.push({ value: teams, label: pl(teams, 'groupe de 5 possible', 'groupes de 5 possibles'), sub: "d'après les classes de la Légion", color: '#C4B5FD' });
    const k = (n) => (n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1).replace('.0', '').replace('.', ',') + 'k' : String(n));
    if (s.cpAvg > 0) list.push({ value: k(s.cpAvg), label: 'CP moyen de la Légion', sub: 'sur ' + s.cpCount + pl(s.cpCount, ' perso renseigné', ' persos renseignés'), color: '#4ADE80' });
    else if (s.maxLevel > 0) list.push({ value: s.maxLevel, label: pl(s.maxLevel, 'perso niveau 45', 'persos niveau 45'), sub: 'niveau max', color: '#4ADE80' });
    v.stats = list.slice(0, 3);
    // Effectif : profils inscrits, ou persos de la Légion tant que tout le monde ne s'est pas inscrit.
    if (typeof s.memberCount === 'number' && persos > s.memberCount) v.memberCount = persos;
  }

  v.classes = CLASSES.map((c) => {
    const x = s.classes.find((y) => y.name === c.name) || { count: 0, target: 0 };
    const open = Math.max(0, x.target - x.count);
    return {
      ...c, icon: CLASS_ICONS[c.name], count: x.count, target: x.target, open, recruit: open > 0,
      pct: x.target ? Math.min(100, Math.round((x.count / x.target) * 100)) : 100,
      aria: c.name + ', ' + c.role + ' : ' + x.count + (x.count > 1 ? ' joueurs' : ' joueur') + ' sur ' + x.target + (open > 0 ? ', on recrute' : ', complet')
    };
  });
  const openCls = v.classes.filter((c) => c.recruit).sort((a, b) => b.open - a.open);
  v.recruitText = openCls.length
    ? 'Pour stabiliser nos deux groupes, voici les places ouvertes en ce moment.'
    : 'Toutes les classes sont au complet, mais on lit toujours les candidatures.';
  v.recruitChips = openCls.slice(0, 4).map((c, i) => ({
    label: c.role + ' ' + c.name + ' · ' + (i === 0 && c.open > 1 ? 'priorité haute' : c.open + (c.open > 1 ? ' places' : ' place')),
    style: 'padding: 6px 12px; border-radius: 999px; font-size: 14px; font-weight: 600; background: ' + ROLE_COLORS[c.role][0] + '; color: ' + ROLE_COLORS[c.role][1]
  }));
  v.news = sortByDateDesc(posts || []).slice(0, 3).map((p) => ({ ...p, when: frDateIso(p.date) }));

  return <View v={v} />;
}
