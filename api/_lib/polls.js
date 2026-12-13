import { discordPost, docs } from './admin.js';

/** Clôture un sondage : calcule le résultat, l'enregistre et le poste sur Discord si demandé. */
export async function closePoll(db, id) {
  const ref = db.doc('polls/' + id);
  const snap = await ref.get();
  if (!snap.exists) return null;
  const p = snap.data();
  const votes = docs(await ref.collection('votes').get());
  const counts = Object.fromEntries((p.options || []).map((o) => [o.k, 0]));
  votes.forEach((v) => { if (v.k in counts) counts[v.k]++; });
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const max = Math.max(0, ...Object.values(counts));
  const leader = (p.options || []).find((o) => counts[o.k] === max && max > 0);
  const result = leader ? leader.label + ' · ' + max + ' votes sur ' + total : 'Aucun vote';
  await ref.set({ open: false, result, total, closedAt: new Date().toISOString().slice(0, 10) }, { merge: true });
  if (p.discord && !p.sent) {
    const role = process.env.DISCORD_ROLE_MEMBER ? '<@&' + process.env.DISCORD_ROLE_MEMBER + '> ' : '';
    const ok = await discordPost(process.env.DISCORD_WEBHOOK_RAID,
      role + 'Sondage terminé : ' + p.question + ' → **' + (leader ? leader.label : 'aucun vote') + '**' + (leader ? ' (' + max + ' votes sur ' + total + ')' : '') + '.').catch(() => false);
    if (ok) await ref.set({ sent: true }, { merge: true });
  }
  return result;
}
