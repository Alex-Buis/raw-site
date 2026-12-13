// Un officier clôture le sondage en cours (et le résultat part sur Discord).
import { OFFICER_RANKS, admin, readBody, verify } from './_lib/admin.js';
import { closePoll } from './_lib/polls.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.status(405).end(); return; }
  const user = await verify(req);
  if (!user || !OFFICER_RANKS.includes(user.rank)) { res.status(403).json({ error: 'officiers uniquement' }); return; }
  const { id } = await readBody(req);
  if (typeof id !== 'string' || !id) { res.status(400).end(); return; }
  const result = await closePoll(admin().db, id);
  res.status(result ? 200 : 404).json({ result });
}
