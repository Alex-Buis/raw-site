// Sauvegarde complète en JSON, récupérée chaque mardi soir par GitHub Actions.
import { admin, docs } from './_lib/admin.js';
import { weekId } from '../src/lib/week.js';

const COLLECTIONS = ['members', 'chars', 'events', 'posts', 'settings', 'applications', 'compos', 'accounts'];

export default async function handler(req, res) {
  if (!process.env.CRON_SECRET || req.headers.authorization !== 'Bearer ' + process.env.CRON_SECRET) { res.status(401).end(); return; }
  const { db } = admin();
  const out = { date: new Date().toISOString() };
  for (const c of COLLECTIONS) out[c] = docs(await db.collection(c).get());
  out.polls = [];
  for (const p of docs(await db.collection('polls').get())) out.polls.push({ ...p, votes: docs(await db.collection('polls/' + p.id + '/votes').get()) });
  const w = weekId();
  out.planning = { week: w };
  for (const k of ['raid', 'pvp', 'absent']) out.planning[k] = docs(await db.collection('planning/' + w + '/' + k).get());
  res.setHeader('Content-Type', 'application/json');
  res.status(200).send(JSON.stringify(out));
}
