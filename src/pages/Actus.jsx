import { useState } from 'react';
import View from '../views/Actus.view.jsx';
import { add, remove, useWatch } from '../lib/db.js';
import { isOfficer, useAuth } from '../lib/auth.jsx';
import { MONTH_SHORT, frDateIso, sortByDateDesc, todayIso } from '../lib/format.js';
import { Area, Btn, Field, Input, OfficerBox, Select } from '../components/ui.jsx';

const CATS = ['Tous', 'Actus du jeu', 'Soirée raid', 'Annonce', 'Vie de guilde'];
const on = 'min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid #A78BFA; background: #A78BFA; color: #0E0E11; font-size: 14px; font-weight: 600';
const off = 'min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid #3C3C45; background: transparent; color: #E7E7EA; font-size: 14px; font-weight: 600';

function PostForm({ user }) {
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget, el = f.elements;
    setBusy(true);
    try {
      await add('posts', {
        date: el.date.value || todayIso(), cat: el.cat.value, title: el.title.value.trim(), text: el.text.value.trim(),
        url: el.url.value.trim(), featured: el.featured.checked, author: user.name, created: Date.now()
      });
      f.reset();
    } finally { setBusy(false); }
  };
  return (
    <OfficerBox title="Publier une actu (officiers)">
      <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        <Field label="Titre"><Input name="title" required maxLength={120} /></Field>
        <Field label="Catégorie"><Select name="cat" defaultValue="Annonce">{CATS.slice(1).map((c) => <option key={c}>{c}</option>)}</Select></Field>
        <Field label="Date"><Input name="date" type="date" defaultValue={todayIso()} /></Field>
        <Field label="Lien (facultatif)"><Input name="url" type="url" placeholder="https://…" /></Field>
        <Field label="Texte" style={{ gridColumn: '1 / -1' }}><Area name="text" required maxLength={2000} /></Field>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, color: '#C4C4CC' }}><input type="checkbox" name="featured" /> Mettre à la une</label>
        <div><Btn type="submit" disabled={busy}>{busy ? 'Publication…' : 'Publier'}</Btn></div>
      </form>
    </OfficerBox>
  );
}

export default function Actus() {
  const [cat, setCat] = useState('Tous');
  const posts = sortByDateDesc(useWatch('posts') || []);
  const { user } = useAuth();
  const officer = isOfficer(user);
  const guild = posts.filter((p) => p.cat !== 'Actus du jeu');
  const featured = guild.find((p) => p.featured) || guild[0];
  const v = {
    cats: CATS.map((c) => ({ label: c, pressed: cat === c ? 'true' : 'false', style: cat === c ? on : off, pick: () => setCat(c) })),
    gameTab: cat === 'Actus du jeu',
    featured: featured ? { ...featured, when: frDateIso(featured.date) } : null,
    editor: officer ? <PostForm user={user} /> : null,
    posts: posts.filter((p) => (cat === 'Tous' || p.cat === cat) && p !== featured).map((p) => {
      const [, m, d] = (p.date || '').split('-').map(Number);
      return {
        ...p, day: String(d || '').padStart(2, '0'), month: MONTH_SHORT[(m || 1) - 1],
        author: p.cat === 'Actus du jeu' ? 'Importé automatiquement · ' + (p.author || 'Discord') : p.author,
        remove: officer ? () => { if (window.confirm('Supprimer « ' + p.title + ' » ?')) remove('posts/' + p.id); } : null
      };
    })
  };
  return <View v={v} />;
}
