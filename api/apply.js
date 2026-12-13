// Candidature envoyée depuis la page Recrutement : revérifiée ici, limitée par adresse IP,
// enregistrée pour les officiers et annoncée sur Discord.
import crypto from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { admin, discordPost, readBody } from './_lib/admin.js';
import { CLASS_NAMES } from '../src/lib/classes.js';

const DAYS = ['Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const MODES = ['Normal', 'Hard', 'Normal + Hard'];

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.status(405).end(); return; }
  const d = await readBody(req);
  const { db } = admin();
  const blocked = () => db.doc('settings/stats').set({ blocked: FieldValue.increment(1) }, { merge: true });

  // Robots : champ piège rempli ou envoi en moins de 3 s -> on ignore sans le dire
  if (d.website || !(d.elapsed >= 3000)) { await blocked(); res.status(200).json({ ok: true }); return; }

  const str = (x, n) => (typeof x === 'string' ? x.trim().slice(0, n) : '');
  const a = {
    name: str(d.name, 16), discord: str(d.discord, 32), cls: str(d.cls, 20), cp: str(d.cp, 8),
    mode: MODES.includes(d.mode) ? d.mode : '', days: Array.isArray(d.days) ? d.days.filter((x) => DAYS.includes(x)) : [],
    msg: str(d.msg, 500)
  };
  const err = [];
  if (!/^[A-Za-zÀ-ÿ]{3,16}$/.test(a.name)) err.push('Nom du personnage : 3 à 16 lettres.');
  if (!/^[a-z0-9._]{2,32}$/.test(a.discord)) err.push('Pseudo Discord : minuscules, chiffres, point ou tiret bas.');
  if (!CLASS_NAMES.includes(a.cls)) err.push('Choisis ta classe.');
  if (!a.mode) err.push('Choisis le mode visé.');
  if (!a.days.length) err.push('Coche au moins un soir disponible.');
  if (a.msg.length < 20) err.push('Ton message doit faire au moins 20 caractères.');
  if (/https?:\/\//i.test(a.msg)) err.push('Pas de lien dans le message, merci.');
  if (d.consent !== true) err.push('Il faut accepter la conservation de tes réponses.');
  if (err.length) { res.status(400).json({ errors: err }); return; }

  // 3 candidatures par heure et par adresse IP au maximum (adresse jamais stockée en clair)
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'inconnue';
  const key = crypto.createHash('sha256').update(ip + (process.env.CRON_SECRET || 'raw')).digest('hex').slice(0, 32);
  const hour = new Date().toISOString().slice(0, 13);
  const rl = db.doc('ratelimits/' + key);
  const over = await db.runTransaction(async (t) => {
    const s = await t.get(rl);
    const cur = s.exists && s.data().hour === hour ? s.data().n : 0;
    if (cur >= 3) return true;
    t.set(rl, { hour, n: cur + 1 });
    return false;
  });
  if (over) { await blocked(); res.status(429).json({ errors: ['Trop de candidatures envoyées depuis ta connexion. Réessaie dans une heure.'] }); return; }

  await db.collection('applications').add({ ...a, ilvl: '', date: new Date().toISOString().slice(0, 10), status: 'contact', trialEnd: '', created: Date.now() });
  await discordPost(process.env.DISCORD_WEBHOOK_OFFICERS,
    `Nouvelle candidature : **${a.name}** (${a.cls}, ${a.mode}), dispo ${a.days.join(', ')}. Discord : ${a.discord}. À voir sur la page Recrues & Légion.`).catch(() => {});
  res.status(200).json({ ok: true });
}
