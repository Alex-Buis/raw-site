// Mon profil : mes persos (CP, mode) et ma fiche sur la page Membres. On y arrive en cliquant sur son pseudo en haut.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { put, useWatch } from '../lib/db.js';
import { useAuth } from '../lib/auth.jsx';
import { CLASS_NAMES } from '../lib/classes.js';
import { Area, Btn, Field, Input, S, Select } from '../components/ui.jsx';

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
    <details open style={{ ...S.card, gap: 0 }}>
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
      <p style={{ margin: 0, color: '#A1A1AA', fontSize: 14 }}>Le CP et le mode s'affichent sur le planning raid. Mode « Aucun » : le perso n'apparaît pas dans les groupes de raid.</p>
      {chars.map((c) => (
        <form key={c.id} onSubmit={(e) => save(e, c)} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end', paddingBottom: 20, borderBottom: '1px solid #2A2A31' }}>
          <div style={{ flex: '1 1 160px', fontWeight: 700 }}>{c.name}<div style={{ fontWeight: 400, fontSize: 14, color: '#A1A1AA' }}>{c.cls}</div></div>
          <Field label="CP" style={{ flex: '0 1 140px' }}><Input name="cp" defaultValue={c.cp && c.cp !== '—' ? c.cp : ''} placeholder="Ex. 48 200" maxLength={10} /></Field>
          <Field label="Mode" style={{ flex: '0 1 200px' }}><Select name="mode" defaultValue={c.mode || 'NH'}><option value="N">Normal</option><option value="H">Hard</option><option value="NH">Normal + Hard</option><option value="0">Aucun (hors raid)</option></Select></Field>
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <Btn type="submit">Enregistrer</Btn>
            <span role="status" style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 4, textAlign: 'center', fontSize: 13, color: '#4ADE80', fontWeight: 600, opacity: ok === c.id ? 1 : 0, transition: 'opacity .2s' }}>Enregistré</span>
          </div>
        </form>
      ))}
    </div>
  );
}

export default function Profil() {
  const { user } = useAuth();
  const members = useWatch('members') || [];
  const chars = (useWatch('chars') || []).filter((c) => c.owner === user.uid);
  const me = members.find((m) => m.id === user.uid);
  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 24px 64px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#4ADE80' }}>Espace membres</p>
      <h1 style={{ margin: 0, fontFamily: 'Chakra Petch, sans-serif', fontSize: 'clamp(32px, 6vw, 48px)' }}>Mon profil</h1>
      <p style={{ margin: 0, color: '#C4C4CC' }}>{user.name} · {user.shown || user.rank}. Tes dispos de la semaine se remplissent dans <Link to="/planning" style={{ color: '#C4B5FD' }}>Planning raid</Link>.</p>
      {chars.length ? <MyChars chars={chars} /> : <div style={S.card}>Tu n'as pas encore de perso. Va sur <Link to="/planning" style={{ color: '#C4B5FD' }}>Planning raid</Link> et clique « C'est moi » sur les tiens.</div>}
      <Profile uid={user.uid} me={me} />
    </div>
  );
}
