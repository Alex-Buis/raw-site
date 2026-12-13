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

/** Trouve le perso (nom exact, serveur Odar) puis lit son CP et son niveau d'objet. null si introuvable.
 *  serverId (appris sur un perso déjà trouvé) filtre la recherche : utile pour les noms courants. */
export async function lookup(name, serverId) {
  let found = [];
  for (let page = 1; page <= 3 && !found.length; page++) {
    const q = new URLSearchParams({ keyword: name, page: String(page), size: '50', localeInfo: 'en-US', region: REGION, ...(serverId ? { serverId: String(serverId) } : {}) });
    const list = (await getJson(SEARCH + '?' + q)).list || [];
    found = list.filter((it) => clean(it.name).toLowerCase() === name.toLowerCase() &&
      (serverId ? String(it.serverId) === String(serverId) : String(it.serverName || '').toLowerCase() === SERVER));
    if (list.length < 50) break;
  }
  if (found.length !== 1) return null;
  const it = found[0];
  const p = new URLSearchParams({ lang: 'en-US', characterId: decodeURIComponent(it.characterId), serverId: String(it.serverId), region: it.region || REGION });
  const data = await getJson(INFO + '?' + p);
  const prof = data.profile || {};
  const il = ((data.stat || {}).statList || []).find((s) => s.type === 'ItemLevel');
  return {
    serverId: it.serverId,
    cp: prof.combatPower != null ? Number(prof.combatPower) : null,
    ilvl: il && Number(il.value) ? Number(il.value) : null,
    level: Number(prof.characterLevel || it.level) || null
  };
}

/** Met à jour les persos par lots (4 à la fois, ~40 s max par appel pour rester sous la limite de Vercel).
 *  Renvoie remaining > 0 s'il en reste : il suffit de rappeler. force = ignorer la limite d'une fois par jour. */
export async function syncCp(db, { force = false } = {}) {
  const start = Date.now();
  const today = new Date().toISOString().slice(0, 10);
  const stateRef = db.doc('settings/cpSync');
  const state = (await stateRef.get()).data() || {};
  if (!force && state.lastRun === today && !state.remaining) return { skipped: true };
  const runStart = state.remaining && state.runStart && Date.now() - state.runStart < 3600000 ? state.runStart : start;
  const chars = (await db.collection('chars').get()).docs.map((d) => ({ id: d.id, ...d.data() }))
    .filter((c) => c.name && !((c.cpTriedAt || 0) >= runStart));
  let serverId = state.serverId || null;
  let ok = 0, missing = 0, failed = 0, i = 0;
  const work = async () => {
    while (i < chars.length && Date.now() - start < 40000 && !(failed >= 5 && !ok)) {
      const c = chars[i++];
      try {
        const r = await lookup(c.name, serverId);
        if (r && r.serverId && !serverId) serverId = r.serverId;
        const upd = { cpTriedAt: Date.now() };
        if (r && r.cp) {
          upd.cp = formatCp(String(r.cp)); upd.cpSyncedAt = Date.now();
          if (r.ilvl) upd.ilvl = String(r.ilvl);
          if (r.level) upd.lvl = r.level;
          ok++;
          if (c.owner && c.owner !== 'import') {
            const m = db.doc('members/' + c.owner);
            const cur = await m.get();
            if (cur.exists && (!(cur.data().cpAuto || 0) || r.cp >= cur.data().cpAuto || cur.data().cpName === c.name)) {
              await m.set({ cp: upd.cp, cpAuto: r.cp, cpName: c.name, ...(upd.ilvl ? { ilvl: upd.ilvl } : {}) }, { merge: true });
            }
          }
        } else missing++;
        await db.doc('chars/' + c.id).set(upd, { merge: true });
      } catch (e) {
        failed++;
        console.error('cp', c.name, e && e.message);
      }
      await wait(150);
    }
  };
  await Promise.all([work(), work(), work(), work()]);
  const remaining = chars.length - i;
  const prev = state.runStart === runStart ? state : {};
  const result = { lastRun: today, at: Date.now(), runStart, serverId, remaining,
    ok: (prev.ok || 0) + ok, missing: (prev.missing || 0) + missing, failed: (prev.failed || 0) + failed };
  await stateRef.set(result, { merge: true });
  return result;
}
