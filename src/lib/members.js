// Fiches de la page Membres : les profils des joueurs inscrits sur le site,
// plus les persos importés de la liste de Légion que personne n'a encore réclamés.
import { parseCp } from './cp.js';
import { ROSTER } from './roster.js';

const RANK_OF = Object.fromEntries(ROSTER.map((r) => [r.name.toLowerCase(), r.rank]));

export function memberCards(members = [], chars = []) {
  const mine = (uid) => chars.filter((c) => c.owner === uid);
  const players = members.filter((m) => !m.hidden).map((m) => {
    const own = mine(m.id);
    return { ...m, game: m.ingame || m.cpName || (own.find((c) => (c.name || '').toLowerCase() === (m.name || '').toLowerCase()) || own[0] || m).name, cls: m.cls || (own[0] && own[0].cls) || '', cp: parseCp(m.cp) ? m.cp : (own.find((c) => parseCp(c.cp)) || {}).cp || '', alts: own.map((c) => c.name).filter((n) => n !== m.name) };
  });
  const pending = chars.filter((c) => c.owner === 'import').map((c) => ({
    id: 'perso-' + c.id, name: c.name, game: c.name, cls: c.cls,
    rank: c.rank || RANK_OF[(c.name || '').toLowerCase()] || 'Soldat',
    bio: '', cp: c.cp && c.cp !== '—' ? c.cp : '', ilvl: '', since: '', build: '', stigma: '', pending: true
  }));
  return [...players, ...pending];
}
