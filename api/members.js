// Liste publique des membres (page Membres) : sans ceux qui ont choisi d'être masqués.
import { admin, docs } from './_lib/admin.js';
import { memberCards } from '../src/lib/members.js';

export default async function handler(req, res) {
  try {
    const { db } = admin();
    const [members, chars] = await Promise.all([db.collection('members').get(), db.collection('chars').get()]);
    const list = memberCards(docs(members), docs(chars).map(({ id, owner, name, cls, cp, rank }) => ({ id, owner, name, cls, cp, rank })))
      .map(({ id, name, cls, rank, bio, cp, ilvl, since, build, stigma, pending, alts }) => ({ id, name, cls, rank, bio, cp, ilvl, since, build, stigma, pending: !!pending, alts: alts || [] }));
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    res.status(200).json(list);
  } catch (e) {
    console.error(e);
    res.status(500).json([]);
  }
}
