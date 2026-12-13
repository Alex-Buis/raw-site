// Liste publique des membres (page Membres) : sans ceux qui ont choisi d'être masqués.
import { admin, docs } from './_lib/admin.js';

export default async function handler(req, res) {
  try {
    const { db } = admin();
    const list = docs(await db.collection('members').get())
      .filter((m) => !m.hidden)
      .map(({ id, name, cls, rank, bio, cp, ilvl, since, build, stigma }) => ({ id, name, cls, rank, bio, cp, ilvl, since, build, stigma }));
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    res.status(200).json(list);
  } catch (e) {
    console.error(e);
    res.status(500).json([]);
  }
}
