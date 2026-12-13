// Chiffres publics de l'accueil et de la page Recrutement (aucune info personnelle).

export default async function handler(req, res) {
  let step = 'chargement';
  try {
    // Imports au moment de l'appel : une erreur de chargement est renvoyée au lieu de faire planter la fonction.
    const { admin, docs } = await import('./_lib/admin.js');
    const { summarize } = await import('../src/lib/summary.js');
    const { weekId } = await import('../src/lib/week.js');
    step = 'firebase';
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
    res.status(500).json({ error: 'indisponible', step, detail: String(e && e.message || e).slice(0, 200) });
  }
}
