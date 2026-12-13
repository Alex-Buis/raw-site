// Mon profil : mes persos (CP, mode) et ma fiche sur la page Membres. On y arrive en cliquant sur son pseudo en haut.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { add, put, remove, useWatch } from '../lib/db.js';
import { weekId } from '../lib/week.js';
import { useAuth } from '../lib/auth.jsx';
import { CLASS_NAMES } from '../lib/classes.js';
import { formatCp, parseCp } from '../lib/cp.js';
import { Area, Btn, Field, Input, S, Select } from '../components/ui.jsx';

function Profile({ uid, me }) {
  const [ok, setOk] = useState(false);
  if (!me) return null;
  const submit = async (e) => {
    e.preventDefault();
    const el = e.currentTarget.elements;
    await put('members/' + uid, {
      cls: el.cls.value, cp: parseCp(el.cp.value) ? formatCp(el.cp.value) : '', ilvl: el.ilvl.value.trim(), bio: el.bio.value.trim().slice(0, 200),
      ingame: decodeURIComponent(el.ingame.value.trim().replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop()).slice(0, 24), build: el.build.value.trim(), stigma: el.stigma.value.trim(), hidden: el.hidden.checked
    });
    setOk(true); setTimeout(() => setOk(false), 2500);
  };
  return (
    <details open style={{ ...S.card, gap: 0 }}>
      <summary style={{ cursor: 'pointer', fontWeight: 700, minHeight: 28, display: 'flex', alignItems: 'center' }}>Mon profil sur la page Membres</summary>
      <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginTop: 14 }}>
        <Field label="Classe"><Select name="cls" defaultValue={me.cls || ''}>{CLASS_NAMES.map((c) => <option key={c}>{c}</option>)}</Select></Field>
        <Field label="CP"><Input name="cp" defaultValue={parseCp(me.cp) ? formatCp(me.cp) : ''} placeholder="Ex. 48 200" maxLength={10} /></Field>
        <Field label="Niveau d'objet"><Input name="ilvl" defaultValue={me.ilvl || ''} placeholder="Ex. 2 600" maxLength={10} /></Field>
        <Field label="Nom en jeu ou lien shugo.gg"><Input name="ingame" defaultValue={me.ingame || ''} placeholder="Ex. Tedi, ou colle le lien de ta fiche" maxLength={24} /></Field>
        <Field label="Lien vers mon build"><Input name="build" type="url" defaultValue={me.build || ''} placeholder="https://…" /></Field>
        <Field label="Lien vers mes Stigmas"><Input name="stigma" type="url" defaultValue={me.stigma || ''} placeholder="https://…" /></Field>
        <Field label="Petite présentation" style={{ gridColumn: '1 / -1' }}><Area name="bio" defaultValue={me.bio || ''} maxLength={200} style={{ minHeight: 70 }} /></Field>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, color: '#C4C4CC' }}><input type="checkbox" name="hidden" defaultChecked={!!me.hidden} /> Ne pas m'afficher sur la page publique Membres</label>
        <div><Btn type="submit" aria-live="polite" style={ok ? { background: '#4ADE80', color: '#0E0E11', minWidth: 140, transition: 'background .2s' } : { minWidth: 140, transition: 'background .2s' }}>{ok ? '✓ Enregistré' : 'Enregistrer'}</Btn></div>
      </form>
    </details>
  );
}

function MyChars({ chars }) {
  const [ok, setOk] = useState('');
  const [edit, setEdit] = useState('');
  if (!chars.length) return null;
  const del = async (c) => {
    if (!window.confirm('Supprimer ' + c.name + ' ? Il disparaîtra du planning raid et PvP.')) return;
    const w = weekId();
    await remove('planning/' + w + '/raid/' + c.id).catch(() => {});
    await remove('planning/' + w + '/pvp/' + c.id).catch(() => {});
    await remove('chars/' + c.id);
  };
  const save = async (e, c) => {
    e.preventDefault();
    const el = e.currentTarget.elements;
    const more = edit === c.id && el.cname.value.trim() ? { name: el.cname.value.trim().slice(0, 24), cls: el.ccls.value } : {};
    await put('chars/' + c.id, { cp: formatCp(el.cp.value), mode: el.mode.value, ...more });
    setEdit(''); setOk(c.id); setTimeout(() => setOk(''), 2500);
  };
  return (
    <div style={{ ...S.card, gap: 12, marginBottom: 16 }}>
      <h2 style={{ margin: 0, fontSize: 20 }}>Mes persos</h2>
      <p style={{ margin: 0, color: '#A1A1AA', fontSize: 14 }}>« Modifier » pour changer le nom ou la classe. Le CP et le mode s'affichent sur le planning raid. Mode « Aucun » : le perso n'apparaît pas dans les groupes de raid.</p>
      {chars.map((c) => (
        <form key={c.id} onSubmit={(e) => save(e, c)} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end', paddingBottom: 14, borderBottom: '1px solid #2A2A31' }}>
          {edit === c.id ? (
            <>
              <Field label="Nom" style={{ flex: '1 1 160px' }}><Input name="cname" defaultValue={c.name} required maxLength={24} /></Field>
              <Field label="Classe" style={{ flex: '0 1 170px' }}><Select name="ccls" defaultValue={c.cls}>{CLASS_NAMES.map((x) => <option key={x}>{x}</option>)}</Select></Field>
            </>
          ) : (
            <div style={{ flex: '1 1 160px', fontWeight: 700 }}>{c.name}<div style={{ fontWeight: 400, fontSize: 14, color: '#A1A1AA' }}>{c.cls}</div></div>
          )}
          <Field label="CP" style={{ flex: '0 1 140px' }}><Input name="cp" defaultValue={parseCp(c.cp) ? formatCp(c.cp) : ''} placeholder="Ex. 48 200" maxLength={10} /></Field>
          <Field label="Mode" style={{ flex: '0 1 200px' }}><Select name="mode" defaultValue={c.mode || 'NH'}><option value="N">Normal</option><option value="H">Hard</option><option value="NH">Normal + Hard</option><option value="0">Aucun (hors raid)</option></Select></Field>
          <Btn type="submit" aria-live="polite" style={ok === c.id ? { background: '#4ADE80', color: '#0E0E11', minWidth: 140, transition: 'background .2s' } : { minWidth: 140, transition: 'background .2s' }}>{ok === c.id ? '✓ Enregistré' : 'Enregistrer'}</Btn>
          <Btn ghost onClick={() => setEdit(edit === c.id ? '' : c.id)} aria-pressed={edit === c.id} style={{ minWidth: 110 }}>{edit === c.id ? 'Annuler' : 'Modifier'}</Btn>
          <Btn ghost onClick={() => del(c)} style={{ minWidth: 120, borderColor: '#5A3A30', color: '#EE9A78' }}>Supprimer</Btn>
        </form>
      ))}
    </div>
  );
}

function AddChar({ uid }) {
  const [ok, setOk] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget, el = form.elements;
    const name = el.pname.value.trim().slice(0, 24);
    if (!name) return;
    await add('chars', { owner: uid, name, cls: el.pcls.value, cp: formatCp(el.pcp.value), mode: el.pmode.value, created: Date.now() });
    form.reset(); setOk(true); setTimeout(() => setOk(false), 2000);
  };
  return (
    <form onSubmit={submit} style={{ ...S.card, flexDirection: 'row', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end' }}>
      <h2 style={{ margin: 0, fontSize: 20, flex: '1 1 100%' }}>Ajouter un personnage</h2>
      <Field label="Nom" style={{ flex: '1 1 180px' }}><Input name="pname" required maxLength={24} placeholder="Nom en jeu" /></Field>
      <Field label="Classe" style={{ flex: '0 1 170px' }}><Select name="pcls">{CLASS_NAMES.map((c) => <option key={c}>{c}</option>)}</Select></Field>
      <Field label="CP" style={{ flex: '0 1 130px' }}><Input name="pcp" maxLength={10} placeholder="Ex. 48 200" /></Field>
      <Field label="Mode" style={{ flex: '0 1 200px' }}><Select name="pmode" defaultValue="NH"><option value="N">Normal</option><option value="H">Hard</option><option value="NH">Normal + Hard</option><option value="0">Aucun (hors raid)</option></Select></Field>
      <Btn type="submit" style={ok ? { background: '#4ADE80', color: '#0E0E11', minWidth: 140 } : { minWidth: 140 }}>{ok ? '✓ Ajouté' : 'Ajouter'}</Btn>
    </form>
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
      {chars.length ? <MyChars chars={chars} /> : <div style={S.card}>Tu n'as pas encore de perso : clique « C'est moi » sur les tiens dans <Link to="/planning" style={{ color: '#C4B5FD' }}>Planning raid</Link>, ou ajoute-les ci-dessous.</div>}
      <AddChar uid={user.uid} />
      <Profile uid={user.uid} me={me} />
    </div>
  );
}
