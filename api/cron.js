// Tâches automatiques, lancées toutes les heures par GitHub Actions (voir .github/workflows/taches.yml) :
// rappel de raid sur Discord, clôture des sondages, actus du jeu, effacement des vieilles candidatures.
import { admin, discordPost, docs } from './_lib/admin.js';
import { closePoll } from './_lib/polls.js';
import { mergeChars, raidDay } from '../src/lib/planning.js';
import { LONG, parisNow, todayIndex, weekId } from '../src/lib/week.js';

const allowed = (req) => process.env.CRON_SECRET && req.headers.authorization === 'Bearer ' + process.env.CRON_SECRET;

async function raidReminder(db, log) {
  const s = await db.doc('settings/raidNotify').get();
  const cfg = s.exists ? s.data() : { on: true, at: '18h' };
  const now = parisNow();
  const today = now.toISOString().slice(0, 10);
  if (!cfg.on || parseInt(cfg.at, 10) !== now.getUTCHours() || cfg.lastSent === today) return;
  const w = weekId();
  const chars = mergeChars(docs(await db.collection('chars').get()), docs(await db.collection('planning/' + w + '/raid').get()));
  const i = todayIndex();
  const d = raidDay(chars, i);
  if (d.lvl < 2) { log.push('rappel : pas 2 groupes ce soir'); return; }
  const role = process.env.DISCORD_ROLE_MEMBER ? '<@&' + process.env.DISCORD_ROLE_MEMBER + '> ' : '';
  const ok = await discordPost(process.env.DISCORD_WEBHOOK_RAID,
    role + 'Raid confirmé ce ' + LONG[i].toLowerCase() + ' : 2 groupes complets ' + d.window + '. Rendez-vous sur le vocal 10 min avant.');
  if (ok) await db.doc('settings/raidNotify').set({ lastSent: today }, { merge: true });
  log.push('rappel : ' + (ok ? 'envoyé' : 'échec'));
}

async function polls(db, log) {
  const open = docs(await db.collection('polls').where('open', '==', true).get());
  for (const p of open) {
    if (p.closeAt && new Date(p.closeAt).getTime() <= Date.now()) { await closePoll(db, p.id); log.push('sondage clos : ' + p.id); }
  }
}

async function gameNews(db, log) {
  const ch = process.env.DISCORD_NEWS_CHANNEL_ID, bot = process.env.DISCORD_BOT_TOKEN;
  if (!ch || !bot) return;
  const r = await fetch('https://discord.com/api/v10/channels/' + ch + '/messages?limit=20', { headers: { Authorization: 'Bot ' + bot } });
  if (!r.ok) { log.push('actus : Discord a répondu ' + r.status); return; }
  let n = 0;
  for (const m of await r.json()) {
    const e = (m.embeds || [])[0] || {};
    const content = (m.content || '').replace(/<[@#&!]+\d+>/g, '').trim();
    const link = e.url || (content.match(/https?:\/\/\S+/) || [])[0] || '';
    const title = (e.title || content.split('\n')[0] || '').replace(/https?:\/\/\S+/g, '').replace(/[*_#>`]/g, '').trim().slice(0, 140);
    if (!title) continue;
    const text = (e.description || content.split('\n').slice(1).join('\n')).replace(/https?:\/\/\S+/g, '').replace(/[*_#>`]/g, '').trim().slice(0, 400);
    const ref = db.doc('posts/dc_' + m.id);
    if ((await ref.get()).exists) continue;
    await ref.set({ date: m.timestamp.slice(0, 10), cat: 'Actus du jeu', title, text, url: link, author: 'salon Discord des news', created: Date.parse(m.timestamp) });
    n++;
  }
  if (n) log.push('actus : ' + n + ' importées');
}

async function purge(db, log) {
  const limit = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  const old = docs(await db.collection('applications').get()).filter((a) => a.decided && a.decided < limit);
  for (const a of old) await db.doc('applications/' + a.id).delete();
  if (old.length) log.push('candidatures effacées : ' + old.length);
}

export default async function handler(req, res) {
  if (!allowed(req)) { res.status(401).end(); return; }
  const { db } = admin();
  const log = [];
  for (const task of [raidReminder, polls, gameNews, purge]) {
    try { await task(db, log); } catch (e) { console.error(e); log.push(task.name + ' : erreur'); }
  }
  res.status(200).json({ ok: true, log });
}
