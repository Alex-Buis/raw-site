// Chiffres publics de l'accueil et de la page Recrutement (aucune info personnelle).
import { admin, docs } from './_lib/admin.js';
import { summarize } from '../src/lib/summary.js';
import { weekId } from '../src/lib/week.js';

export default async function handler(req, res) {
  try {
    const { db } = admin();
    const w = weekId();
    const [members, chars, raid, pvp, events, stats, targets] = await Promise.all([
      db.collection('members').get(), db.collection('chars').get(),
      db.collection('planning/' + w + '/raid').get(), db.collection('planning/' + w + '/pvp').get(),
      db.collection('events').get(), db.doc('settings/stats').get(), db.doc('settings/targets').get()
    ]);
    const s = summarize({
      members: docs(members), chars: docs(chars), raid: docs(raid), pvp: docs(pvp), events: docs(events),
      stats: stats.exists ? stats.data() : null, targets: targets.exists ? targets.data() : null
    });
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    res.status(200).json(s);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'indisponible' });
  }
}
