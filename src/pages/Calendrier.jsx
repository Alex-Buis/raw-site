import { useState } from 'react';
import View from '../views/Calendrier.view.jsx';
import { add, remove, useWatch } from '../lib/db.js';
import { isOfficer, useAuth } from '../lib/auth.jsx';
import { parisNow } from '../lib/week.js';
import { Btn, Field, Input, OfficerBox, Select } from '../components/ui.jsx';

const CAT = {
  jeu: { label: 'Jeu', color: '#7FB2E5', bg: '#1F2E40' },
  maint: { label: 'Maintenance', color: '#C4C4CC', bg: '#222228' },
  raid: { label: 'Raid', color: '#C4B5FD', bg: '#261F3D' },
  pvp: { label: 'PvP', color: '#EE9A78', bg: '#3A2620' },
  guilde: { label: 'Soirée spéciale', color: '#4ADE80', bg: '#1A3324' }
};
const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const pad = (n) => String(n).padStart(2, '0');

function EventForm({ date, setDate }) {
  const submit = async (e) => {
    e.preventDefault();
    const el = e.currentTarget.elements;
    const t = el.t.value.trim() + (el.h.value ? ' · ' + el.h.value.replace(':', 'h').replace(/h00$/, 'h') : '');
    await add('events', { date: el.date.value, cat: el.cat.value, t });
    el.t.value = '';
  };
  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 24px 0' }}>
      <OfficerBox title="Ajouter un événement (officiers)" open={!!date}>
        <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, alignItems: 'end' }}>
          <Field label="Date"><Input name="date" type="date" required value={date || ''} onChange={(e) => setDate(e.target.value)} /></Field>
          <Field label="Heure (facultatif)"><Input name="h" type="time" /></Field>
          <Field label="Catégorie"><Select name="cat" defaultValue="raid">{Object.keys(CAT).map((k) => <option key={k} value={k}>{CAT[k].label}</option>)}</Select></Field>
          <Field label="Titre"><Input name="t" required maxLength={60} placeholder="Ex. Ludra Hard" /></Field>
          <div><Btn type="submit">Ajouter</Btn></div>
        </form>
        <p style={{ margin: 0, fontSize: 13, color: '#A1A1AA' }}>La maintenance du mercredi s'affiche toute seule. Clique sur un événement du calendrier pour le supprimer.</p>
      </OfficerBox>
    </section>
  );
}

export default function Calendrier() {
  const now = parisNow();
  const [ym, setYm] = useState([now.getUTCFullYear(), now.getUTCMonth()]);
  const [off, setOff] = useState({});
  const [formDate, setFormDate] = useState('');
  const events = useWatch('events') || [];
  const { user } = useAuth();
  const officer = isOfficer(user);
  const [y, m] = ym;
  const first = new Date(Date.UTC(y, m, 1));
  const lead = (first.getUTCDay() + 6) % 7; // lundi = 0
  const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const weeks = Math.ceil((lead + days) / 7);
  const todayIso = now.toISOString().slice(0, 10);
  const cells = [];
  for (let i = 0; i < weeks * 7; i++) {
    const d = new Date(Date.UTC(y, m, 1 - lead + i));
    const iso = d.toISOString().slice(0, 10);
    const inMonth = d.getUTCMonth() === m;
    const list = inMonth ? events.filter((e) => e.date === iso).map((e) => ({ ...e })) : [];
    if (inMonth && d.getUTCDay() === 3) list.unshift({ cat: 'maint', t: 'Maintenance 6h–8h', auto: true });
    const today = iso === todayIso;
    cells.push({
      n: d.getUTCDate(),
      add: officer && inMonth ? () => { setFormDate(iso); window.scrollTo({ top: 0, behavior: 'smooth' }); } : null,
      items: list.filter((e) => !off[e.cat] && CAT[e.cat]).map((e) => ({
        t: e.t,
        remove: officer && !e.auto ? () => { if (window.confirm('Supprimer « ' + e.t + ' » ?')) remove('events/' + e.id); } : undefined,
        style: 'font-size: 12px; line-height: 1.3; padding: 3px 6px; border-radius: 5px; background: ' + CAT[e.cat].bg + '; color: ' + CAT[e.cat].color + (officer && !e.auto ? '; cursor: pointer' : '')
      })),
      cellStyle: 'min-height: 118px; padding: 8px; border-radius: 10px; display: flex; flex-direction: column; gap: 4px; ' + (today ? 'background: #1B1726; border: 1px solid #A78BFA' : inMonth ? 'background: #17171B; border: 1px solid #2A2A31' : 'background: transparent; border: 1px solid #1E1E23'),
      numStyle: 'font-size: 13px; font-weight: 700; ' + (today ? 'color: #C4B5FD' : inMonth ? 'color: #E7E7EA' : 'color: #8E8E98')
    });
  }
  const v = {
    monthLabel: MONTHS[m] + ' ' + y,
    prev: () => setYm(m === 0 ? [y - 1, 11] : [y, m - 1]),
    next: () => setYm(m === 11 ? [y + 1, 0] : [y, m + 1]),
    editor: officer ? <EventForm date={formDate} setDate={setFormDate} /> : null,
    cells,
    cats: Object.keys(CAT).map((k) => ({
      label: CAT[k].label, pressed: off[k] ? 'false' : 'true',
      toggle: () => setOff({ ...off, [k]: !off[k] }),
      style: 'display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 999px; font-size: 14px; font-weight: 600; border: 1px solid ' + (off[k] ? '#3C3C45; background: transparent; color: #8E8E98' : CAT[k].color + '; background: ' + CAT[k].bg + '; color: ' + CAT[k].color),
      dot: 'width: 10px; height: 10px; border-radius: 999px; background: ' + (off[k] ? '#52525B' : CAT[k].color)
    }))
  };
  return <View v={v} />;
}
