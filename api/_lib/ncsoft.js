// Lecture du CP et du niveau d'objet sur l'API publique des personnages AION 2 (version globale) de NCSOFT,
// la même que shugo.gg. API non documentée : si elle change, la synchro s'arrête et la saisie manuelle reste.
// Une fois par jour au plus ; en cas d'échec, les dernières valeurs sont gardées.
import { formatCp } from '../../src/lib/cp.js';

const SEARCH = 'https://api-search.plaync.com/aion2global/search/v2/character';
const INFO = 'https://aion2.plaync.com/api/character/info';
const SERVER = 'odar';
const REGION = 'eu';
const HEADERS = { Accept: 'application/json', 'User-Agent': 'RAW-guilde/1.0' };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clean = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();

async function getJson(url) {
  const r = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}

/** Trouve le perso (nom exact, serveur Odar) puis lit son CP et son niveau d'objet. null si introuvable. */
export async function lookup(name) {
  const q = new URLSearchParams({ keyword: name, page: '1', size: '30', localeInfo: 'en-US', region: REGION });
  const found = ((await getJson(SEARCH + '?' + q)).list || []).filter((it) =>
    clean(it.name).toLowerCase() === name.toLowerCase() && String(it.serverName || '').toLowerCase() === SERVER);
  if (found.length !== 1) return null;
  const it = found[0];
  const p = new URLSearchParams({ lang: 'en-US', characterId: decodeURIComponent(it.characterId), serverId: String(it.serverId), region: it.region || REGION });
  const data = await getJson(INFO + '?' + p);
  const prof = data.profile || {};
  const il = ((data.stat || {}).statList || []).find((s) => s.type === 'ItemLevel');
  return {
    cp: prof.combatPower != null ? Number(prof.combatPower) : null,
    ilvl: il && Number(il.value) ? Number(il.value) : null,
    level: Number(prof.characterLevel || it.level) || null
  };
}

/** Met à jour tous les persos. force = ignorer la limite d'une fois par jour. */
export async function syncCp(db, { force = false } = {}) {
  const today = new Date().toISOString().slice(0, 10);
  const stateRef = db.doc('settings/cpSync');
  const state = (await stateRef.get()).data() || {};
  if (!force && state.lastRun === today) return { skipped: true };
  const chars = (await db.collection('chars').get()).docs.map((d) => ({ id: d.id, ...d.data() }));
  let ok = 0, missing = 0, failed = 0;
  const best = {}; // par propriétaire : meilleur CP, pour la fiche Membres
  for (const c of chars) {
    if (!c.name) continue;
    try {
      const r = await lookup(c.name);
      if (!r || !r.cp) { missing++; continue; }
      const upd = { cp: formatCp(String(r.cp)), cpSyncedAt: Date.now() };
      if (r.ilvl) upd.ilvl = String(r.ilvl);
      if (r.level) upd.lvl = r.level;
      await db.doc('chars/' + c.id).set(upd, { merge: true });
      ok++;
      if (c.owner && c.owner !== 'import' && (!best[c.owner] || r.cp > best[c.owner].cp)) best[c.owner] = { cp: r.cp, ilvl: r.ilvl };
    } catch (e) {
      failed++;
      if (failed >= 5 && !ok) break; // l'API ne répond plus : on arrête et on garde tout
    }
    await wait(300);
  }
  for (const [uid, b] of Object.entries(best)) {
    const m = await db.doc('members/' + uid).get();
    if (!m.exists) continue;
    await db.doc('members/' + uid).set({ cp: formatCp(String(b.cp)), ...(b.ilvl ? { ilvl: String(b.ilvl) } : {}) }, { merge: true });
  }
  const result = { lastRun: today, at: Date.now(), ok, missing, failed };
  await stateRef.set(result, { merge: true });
  return result;
}
