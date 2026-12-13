// Synchro du CP et du niveau d'objet depuis l'API officielle : tâche quotidienne de Vercel (CRON_SECRET),
// ou bouton « Mettre à jour maintenant » d'un officier.
import { OFFICER_RANKS, admin, verify } from './_lib/admin.js';
import { syncCp } from './_lib/ncsoft.js';

export const config = { maxDuration: 60 };

export default async function handler(req, res) {
  const cron = process.env.CRON_SECRET && req.headers.authorization === 'Bearer ' + process.env.CRON_SECRET;
  let force = false;
  if (!cron) {
    const user = req.method === 'POST' ? await verify(req) : null;
    if (!user || !OFFICER_RANKS.includes(user.rank)) { res.status(403).json({ error: 'officiers uniquement' }); return; }
    force = true;
  }
  try {
    res.status(200).json(await syncCp(admin().db, { force }));
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'API des personnages indisponible' });
  }
}
