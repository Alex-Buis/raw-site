// Outils communs aux fonctions serveur (Vercel) : Firebase Admin, Discord, réponses.
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

function credentials() {
  let raw = process.env.FIREBASE_SERVICE_ACCOUNT || '';
  if (raw && !raw.trim().startsWith('{')) raw = Buffer.from(raw, 'base64').toString('utf8');
  if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT manquant');
  return JSON.parse(raw);
}

export function admin() {
  if (!getApps().length) initializeApp({ credential: cert(credentials()) });
  return { db: getFirestore(), auth: getAuth() };
}

export const OFFICER_RANKS = ["Officier d'élite", 'Commandant'];

/** Vérifie le jeton Firebase envoyé par le site. Renvoie le jeton décodé ou null. */
export async function verify(req) {
  const h = req.headers.authorization || '';
  const t = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (!t) return null;
  try { return await admin().auth.verifyIdToken(t); } catch { return null; }
}

export function siteUrl(req) {
  if (env('SITE_URL')) return env('SITE_URL').replace(/\/$/, '');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return 'https://' + host;
}

/** Poste un message sur un salon Discord via un webhook (adresse gardée côté serveur). */
export async function discordPost(webhook, content) {
  if (!webhook) return false;
  const r = await fetch(webhook, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'RAW Planning', content, allowed_mentions: { parse: ['roles'] } })
  });
  return r.ok;
}

export async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return {}; }
}

export const docs = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }));

/** Lit une variable d'environnement en retirant espaces et guillemets collés par erreur. */
export function env(name) {
  return (process.env[name] || '').trim().replace(/^["']|["']$/g, '').trim();
}
