import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

function Profile({ uid, me }) {
  const [ok, setOk] = useState(false);
  if (!me) return null;
  const submit = async (e) => {
    e.preventDefault();
    const el = e.currentTarget.elements;
    await put('members/' + uid, {
      cls: el.cls.value, cp: el.cp.value.trim(), ilvl: el.ilvl.value.trim(), bio: el.bio.value.trim().slice(0, 200),
      build: el.build.value.trim(), stigma: el.stigma.value.trim(), hidden: el.hidden.checked
    });
    setOk(true); setTimeout(() => setOk(false), 2500);
  };
  return (
    <details style={{ ...S.card, gap: 0 }}>
      <summary style={{ cursor: 'pointer', fontWeight: 700, minHeight: 28, display: 'flex', alignItems: 'center' }}>Mon profil sur la page Membres</summary>
      <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginTop: 14 }}>
        <Field label="Classe"><Select name="cls" defaultValue={me.cls || ''}>{CLASS_NAMES.map((c) => <option key={c}>{c}</option>)}</Select></Field>
        <Field label="CP"><Input name="cp" defaultValue={me.cp || ''} placeholder="Ex. 48 200" maxLength={10} /></Field>
        <Field label="Niveau d'objet"><Input name="ilvl" defaultValue={me.ilvl || ''} placeholder="Ex. 2 600" maxLength={10} /></Field>
        <Field label="Lien vers mon build"><Input name="build" type="url" defaultValue={me.build || ''} placeholder="https://…" /></Field>
        <Field label="Lien vers mes Stigmas"><Input name="stigma" type="url" defaultValue={me.stigma || ''} placeholder="https://…" /></Field>
        <Field label="Petite présentation" style={{ gridColumn: '1 / -1' }}><Area name="bio" defaultValue={me.bio || ''} maxLength={200} style={{ minHeight: 70 }} /></Field>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, color: '#C4C4CC' }}><input type="checkbox" name="hidden" defaultChecked={!!me.hidden} /> Ne pas m'afficher sur la page publique Membres</label>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Btn type="submit">Enregistrer</Btn>{ok ? <span style={{ color: '#4ADE80', fontWeight: 600 }}>Enregistré</span> : null}</div>
      </form>
    </details>
  );
}

function MyChars({ chars }) {
  const [ok, setOk] = useState('');
  if (!chars.length) return null;
  const save = async (e, c) => {
    e.preventDefault();
    const el = e.currentTarget.elements;
    await put('chars/' + c.id, { cp: el.cp.value.trim().slice(0, 10) || '—', mode: el.mode.value });
    setOk(c.id); setTimeout(() => setOk(''), 2500);
  };
  return (
    <div style={{ ...S.card, gap: 12, marginBottom: 16 }}>
      <h2 style={{ margin: 0, fontSize: 20 }}>Mes persos</h2>
      <p style={{ margin: 0, color: '#A1A1AA', fontSize: 14 }}>Le CP et le mode s'affichent sur le planning raid.</p>
      {chars.map((c) => (
        <form key={c.id} onSubmit={(e) => save(e, c)} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end' }}>
          <div style={{ flex: '1 1 160px', fontWeight: 700 }}>{c.name}<div style={{ fontWeight: 400, fontSize: 14, color: '#A1A1AA' }}>{c.cls}</div></div>
          <Field label="CP" style={{ flex: '0 1 140px' }}><Input name="cp" defaultValue={c.cp && c.cp !== '—' ? c.cp : ''} placeholder="Ex. 48 200" maxLength={10} /></Field>
          <Field label="Mode" style={{ flex: '0 1 180px' }}><Select name="mode" defaultValue={c.mode || 'NH'}><option value="N">Normal</option><option value="H">Hard</option><option value="NH">Normal + Hard</option></Select></Field>
          <Btn type="submit">Enregistrer</Btn>{ok === c.id ? <span style={{ color: '#4ADE80', fontWeight: 600 }}>Enregistré</span> : null}
        </form>
      ))}
    </div>
  );
}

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

  const me = members.find((m) => m.id === user.uid) || { name: user.name, rank: user.rank };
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
    sub: [me.cls, me.rank || user.rank, me.ilvl ? "niveau d'objet " + me.ilvl : null, 'semaine du ' + s.getUTCDate() + ' au ' + e.getUTCDate() + ' ' + MONTHS[e.getUTCMonth()]].filter(Boolean).join(' · '),
    party: party.join(' '),
    missing: mine.length === 0 ? 'Ajoute ton personnage sur le planning' : todo.length ? 'Il te reste ' + todo.map((i) => LONG[i].toLowerCase() + ' ' + DATES[i].split(' ')[0]).join(', ') + ' à remplir' : '',
    doneText: absent.length ? "C'est noté : absent·e " + absent.map((i) => LONG[i].toLowerCase()).join(', ') + '. Ton planning est complet pour la semaine.' : 'Ton planning est complet pour la semaine. Merci !',
    absent: () => put('planning/' + w + '/absent/' + user.uid, { owner: user.uid, days: [...new Set([...absent, ...todo])] }),
    stats: [
      { label: 'Sorties prévues', value: raids + pvps, color: '#C4B5FD' },
      { label: 'Raids', value: raids, color: '#F4F4F5' },
      { label: 'PvP', value: pvps, color: '#F4F4F5' },
      { label: 'Heures dispo', value: halfHours / 2 + ' h', color: '#4ADE80' }
    ],
    days,
    profile: <><MyChars chars={charDocs.filter((c) => c.owner === user.uid)} /><Profile uid={user.uid} me={members.find((m) => m.id === user.uid)} /></>,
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
