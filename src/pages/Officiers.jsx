import { useRef, useState } from 'react';
import View from '../views/Officiers.view.jsx';
import { add, put, remove, useWatch, watch } from '../lib/db.js';
import { RANKS, idToken, useAuth } from '../lib/auth.jsx';
import { CLASSES, CLASS_NAMES, DEFAULT_TARGETS } from '../lib/classes.js';
import { frDateIso, sortByDateDesc } from '../lib/format.js';
import { weekId } from '../lib/week.js';
import { classCounts } from '../lib/summary.js';
import { S } from '../components/ui.jsx';

const ST = { contact: ['À contacter', '#2E1F1A', '#EE9A78'], trial: ['En essai', '#261F3D', '#C4B5FD'], ok: ['Accepté', '#1A3324', '#4ADE80'], no: ['Refusé', '#222228', '#A1A1AA'] };
const COLLECTIONS = ['members', 'chars', 'events', 'posts', 'polls', 'settings', 'applications'];

const once = (path) => new Promise((res) => { let stop = () => {}; stop = watch(path, (d) => { if (d !== undefined) { res(d); setTimeout(() => stop(), 0); } }); });

/** Cherche des personnages dans un export JSON quelconque (ancien planning). */
export function findChars(json) {
  const out = [];
  const lower = Object.fromEntries(CLASS_NAMES.map((c) => [c.toLowerCase(), c]));
  const walk = (o) => {
    if (Array.isArray(o)) { o.forEach(walk); return; }
    if (!o || typeof o !== 'object') return;
    const name = o.name || o.pseudo || o.nom || o.perso || o.character;
    const cls = o.cls || o.class || o.classe || o.job;
    if (typeof name === 'string' && typeof cls === 'string' && lower[cls.toLowerCase()]) {
      out.push({ name: name.trim().slice(0, 24), cls: lower[cls.toLowerCase()], cp: String(o.cp || o.CP || o.power || '—'), ...(typeof (o.rank || o.rang) === 'string' ? { rank: (o.rank || o.rang).slice(0, 24) } : {}) });
    }
    Object.values(o).forEach(walk);
  };
  walk(json);
  const seen = new Set();
  return out.filter((c) => (seen.has(c.name) ? false : seen.add(c.name)));
}

function Tools({ commander, chars }) {
  const [msg, setMsg] = useState('');
  const sync = useWatch('settings/cpSync');
  const [found, setFound] = useState(null);
  const importRef = useRef(null);
  const restoreRef = useRef(null);
  const badge = <span style={{ fontSize: 12, fontWeight: 700, padding: '3px 9px', borderRadius: 999, background: '#3A2620', color: '#EE9A78' }}>Commandant</span>;
  const box = { ...S.card, flex: '1 1 360px', gap: 10 };
  const btn = { minHeight: 44, padding: '0 16px', borderRadius: 10, border: '1px solid #A78BFA', background: 'transparent', color: '#C4B5FD', fontWeight: 700 };
  const read = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => { try { res(JSON.parse(r.result)); } catch (e) { rej(e); } }; r.readAsText(file); });

  const backup = async () => {
    setMsg('Préparation de la sauvegarde…');
    const data = {};
    for (const c of COLLECTIONS) data[c] = await once(c);
    data['planning/' + weekId()] = { raid: await once('planning/' + weekId() + '/raid'), pvp: await once('planning/' + weekId() + '/pvp') };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    a.download = 'raw-sauvegarde-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    setMsg('Sauvegarde téléchargée.');
  };
  const restore = async (file) => {
    const data = await read(file);
    if (!window.confirm('Restaurer cette sauvegarde ? Les documents présents dans le fichier seront réécrits.')) return;
    let n = 0;
    for (const c of COLLECTIONS) for (const d of data[c] || []) { const { id, ...rest } = d; await put(c + '/' + id, rest); n++; }
    setMsg(n + ' documents restaurés.');
  };
  return (
    <>
      <div style={box}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}><h2 style={{ margin: 0, fontSize: 20 }}>Reprendre l'ancien planning</h2>{badge}</div>
        <p style={{ margin: 0, color: '#C4C4CC' }}>Importe les persos de ludra-bears.vercel.app pour que personne n'ait à tout ressaisir. Chacun retrouve ensuite son perso sur le planning et clique sur « C'est moi ».</p>
        <ol style={{ margin: 0, paddingLeft: 20, color: '#C4C4CC' }}>
          <li>Export de l'ancienne base Firebase (fichier JSON, depuis la console Firebase).</li>
          <li>Aperçu des persos trouvés.</li>
          <li>Validation, puis l'ancien site renvoie vers le nouveau.</li>
        </ol>
        {found ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span>{found.length} persos trouvés : {found.slice(0, 12).map((c) => c.name + ' (' + c.cls + ')').join(', ')}{found.length > 12 ? '…' : ''}</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" style={btn} disabled={!found.length} onClick={async () => { setMsg('Import en cours…'); let n = 0; try { let up = 0; for (const c of found) { const same = chars.find((x) => (x.name || '').toLowerCase() === c.name.toLowerCase()); if (same) { const { cp, ...fix } = c; await put('chars/' + same.id, fix); up++; } else { await add('chars', { ...c, owner: 'import', mode: 'NH', created: Date.now() }); n++; } } setMsg(n + ' persos ajoutés, ' + up + ' déjà présents mis à jour (classe, rang).'); setFound(null); } catch (e) { setMsg('Import arrêté après ' + n + ' persos : ' + (e && e.code === 'permission-denied' ? 'la base a refusé l’écriture (règles Firestore à mettre à jour).' : (e && (e.code || e.message)) || 'erreur inconnue')); } }}>Importer</button>
              <button type="button" style={{ ...btn, borderColor: '#3C3C45', color: '#E7E7EA' }} onClick={() => setFound(null)}>Annuler</button>
            </div>
          </div>
        ) : (
          <button type="button" style={btn} disabled={!commander} onClick={() => importRef.current.click()}>Choisir le fichier d'export</button>
        )}
        <input ref={importRef} type="file" accept="application/json,.json" hidden onChange={async (e) => { try { setFound(findChars(await read(e.target.files[0]))); } catch { setMsg('Fichier illisible : il faut un export JSON.'); } e.target.value = ''; }} />
      </div>
      <div style={box}>
        <h2 style={{ margin: 0, fontSize: 20 }}>CP et niveau d'objet automatiques</h2>
        <p style={{ margin: 0, color: '#C4C4CC' }}>Chaque nuit, le site lit le CP et le niveau d'objet de chaque perso (serveur Odar) sur l'API officielle de NCSOFT, comme shugo.gg. Si ça échoue, les dernières valeurs restent et chacun peut toujours corriger à la main dans son profil.</p>
        <p style={{ margin: 0, color: '#8E8E98', fontSize: 14 }}>{sync && sync.at ? 'Dernière mise à jour : ' + new Date(sync.at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) + ' · ' + sync.ok + ' persos à jour' + (sync.missing ? ', ' + sync.missing + ' introuvables' : '') + (sync.failed ? ', ' + sync.failed + ' en échec' : '') : 'Pas encore lancée.'}</p>
        <div><button type="button" style={btn} onClick={async () => { setMsg('Mise à jour des CP en cours…'); try { let j = {}; for (let n = 0; n < 6; n++) { const r = await fetch('/api/cp-sync', { method: 'POST', headers: { Authorization: 'Bearer ' + (await idToken()) } }); j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(); if (!j.remaining) break; setMsg('Mise à jour des CP en cours… (' + j.ok + ' à jour, encore ' + j.remaining + ')'); } setMsg(j.ok + ' persos mis à jour' + (j.missing ? ', ' + j.missing + ' introuvables sur Odar (nom différent en jeu ?)' : '') + (j.failed ? ', ' + j.failed + ' en échec' : '') + (j.remaining ? ', ' + j.remaining + ' restants : relance le bouton' : '') + '.'); } catch { setMsg('L’API officielle ne répond pas : les CP actuels sont gardés.'); } }}>Mettre à jour maintenant</button></div>
      </div>
      <div style={box}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}><h2 style={{ margin: 0, fontSize: 20 }}>Sauvegardes</h2>{badge}</div>
        <p style={{ margin: 0, color: '#C4C4CC' }}>Une copie complète part automatiquement chaque mardi à 23h, juste avant la remise à zéro du planning (8 gardées). Tu peux aussi en télécharger une tout de suite.</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" style={btn} disabled={!commander} onClick={backup}>Télécharger une sauvegarde</button>
          <button type="button" style={{ ...btn, borderColor: '#3C3C45', color: '#E7E7EA' }} disabled={!commander} onClick={() => restoreRef.current.click()}>Restaurer…</button>
        </div>
        <input ref={restoreRef} type="file" accept="application/json,.json" hidden onChange={(e) => { restore(e.target.files[0]).catch(() => setMsg('Fichier de sauvegarde illisible.')); e.target.value = ''; }} />
      </div>
      {msg ? <p role="status" style={{ flex: '1 1 100%', margin: 0, color: '#4ADE80', fontWeight: 600 }}>{msg}</p> : null}
    </>
  );
}

export default function Officiers() {
  const { user } = useAuth();
  const recs = sortByDateDesc(useWatch('applications') || []);
  const members = useWatch('members') || [];
  const chars = useWatch('chars') || [];
  const targetsDoc = useWatch('settings/targets');
  const stats = useWatch('settings/stats') || {};
  const tg = { ...DEFAULT_TARGETS, ...(targetsDoc || {}) };
  delete tg.id;
  const count = (k) => recs.filter((r) => r.status === k).length;

  const counted = classCounts(chars, tg);
  const classes = CLASSES.map((c) => {
    const n = counted.find((x) => x.name === c.name).count;
    const t = tg[c.name] ?? 0;
    return {
      ...c, count: n, target: t, open: Math.max(0, t - n), pct: t ? Math.min(100, Math.round((n / t) * 100)) : 100,
      setTarget: (e) => put('settings/targets', { [c.name]: Math.max(0, Math.min(20, +e.target.value || 0)) })
    };
  });
  const missing = classes.filter((c) => c.open > 0).sort((a, b) => b.open - a.open);
  const month = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  const recent = recs.filter((r) => (r.date || '') >= month);
  const ludra = stats.ludra || 0;
  const tiny = { minWidth: 36, minHeight: 32, borderRadius: 8, border: '1px solid #3C3C45', background: 'transparent', color: '#E7E7EA', fontWeight: 700 };
  const umami = import.meta.env.VITE_UMAMI_DASHBOARD;

  const v = {
    nContact: count('contact'), nTrial: count('trial'), nOk: count('ok'),
    recs: recs.map((r) => ({
      ...r, cp: r.cp || '—', ilvl: r.ilvl || r.cp || '—', date: frDateIso(r.date), trial: r.status === 'trial' ? frDateIso(r.trialEnd) || '—' : r.status === 'ok' ? 'Terminé' : '—',
      msg: [r.days && r.days.length ? 'Soirs : ' + r.days.join(', ') : '', r.msg].filter(Boolean).join('\n'),
      aria: 'Statut de ' + r.name,
      opts: Object.keys(ST).map((k) => ({ v: k, l: ST[k][0] })),
      selStyle: 'min-height: 40px; padding: 0 10px; border-radius: 8px; font-size: 13px; font-weight: 700; border: 1px solid ' + ST[r.status || 'contact'][2] + '; background: ' + ST[r.status || 'contact'][1] + '; color: ' + ST[r.status || 'contact'][2],
      change: (e) => {
        const val = e.target.value;
        const end = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
        put('applications/' + r.id, { status: val, trialEnd: val === 'trial' && !r.trialEnd ? end : r.trialEnd || '', decided: val === 'ok' || val === 'no' ? new Date().toISOString().slice(0, 10) : '' });
      },
      remove: () => { if (window.confirm('Effacer la candidature de ' + r.name + ' ?')) remove('applications/' + r.id); }
    })),
    classes,
    priority: missing.length ? missing.map((c) => c.name + ' (manque ' + c.open + ')').join(', ') + '.' : 'toutes les classes sont au complet.',
    statsNote: umami ? 'Visites : mesure anonyme, sans cookie, seulement si le visiteur accepte' : 'Calculées à partir des données du site',
    stats: [
      { label: 'candidatures sur 30 jours', value: recent.length, extra: <span style={{ fontSize: 13, color: '#A1A1AA' }}>{recent.length ? 'dont ' + recent.filter((r) => r.status === 'contact').length + ' à contacter' : 'aucune pour l’instant'}</span> },
      { label: 'envois de robots bloqués', value: stats.blocked || 0, extra: <span style={{ fontSize: 13, color: '#A1A1AA' }}>piège invisible et délai</span> },
      { label: 'membres · persos au planning', value: members.length + ' · ' + chars.length, extra: <span style={{ fontSize: 13, color: '#A1A1AA' }}>{chars.filter((c) => c.owner === 'import').length} persos importés pas encore réclamés</span> },
      {
        label: 'fois Ludra vaincu', value: ludra,
        extra: <span style={{ display: 'flex', gap: 6 }}><button type="button" style={tiny} aria-label="Retirer une victoire" onClick={() => put('settings/stats', { ludra: Math.max(0, ludra - 1) })}>−</button><button type="button" style={tiny} aria-label="Ajouter une victoire" onClick={() => put('settings/stats', { ludra: ludra + 1 })}>+</button>{umami ? <a href={umami} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, alignSelf: 'center' }}>Voir les visites</a> : null}</span>
      }
    ],
    tools: <Tools commander={(RANKS[user.rank] || 0) >= 3} chars={chars} />
  };
  return <View v={v} />;
}
