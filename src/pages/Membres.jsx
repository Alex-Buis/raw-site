import { useState } from 'react';
import View from '../views/Membres.view.jsx';
import { usePublicMembers } from '../lib/db.js';
import { ROLE_COLORS, roleOf } from '../lib/classes.js';
import { formatCp } from '../lib/cp.js';
import { RANKS, useAuth } from '../lib/auth.jsx';

const chip = (on) => 'min-height: 44px; padding: 0 16px; border-radius: 999px; font-size: 14px; font-weight: 600; ' + (on ? 'border: 1px solid #A78BFA; background: #A78BFA; color: #0E0E11' : 'border: 1px solid #3C3C45; background: transparent; color: #E7E7EA');

export default function Membres() {
  const [st, setSt] = useState({ role: 'Tous', rank: 'Tous', q: '' });
  const { user } = useAuth();
  const all = (usePublicMembers(!!user) || []).filter((m) => !m.hidden)
    .sort((a, b) => (RANKS[b.rank] || 0) - (RANKS[a.rank] || 0) || (a.since || '').localeCompare(b.since || '') || a.name.localeCompare(b.name));
  const q = st.q.trim().toLowerCase();
  const list = all.filter((m) => {
    const role = roleOf(m.cls);
    return (st.role === 'Tous' || role === st.role)
      && (st.rank === 'Tous' || (st.rank === 'Officiers' ? m.rank !== 'Soldat' : m.rank === 'Soldat'))
      && (!q || (m.name + ' ' + m.cls).toLowerCase().includes(q));
  });
  const mk = (key, vals) => vals.map((x) => ({ label: x, pressed: st[key] === x ? 'true' : 'false', style: chip(st[key] === x), pick: () => setSt({ ...st, [key]: x }) }));
  const v = {
    roles: mk('role', ['Tous', 'Tank', 'Support', 'DPS']),
    ranks: mk('rank', ['Tous', 'Officiers', 'Soldat']),
    search: (e) => setSt({ ...st, q: e.target.value }),
    count: all.length,
    shown: list.length,
    empty: list.length === 0,
    members: list.map((m) => {
      const role = roleOf(m.cls);
      const rc = ROLE_COLORS[role];
      return {
        ...m, role, bio: m.bio || (m.pending ? 'Pas encore inscrit sur le site : il suffit de se connecter avec Discord et de cliquer « C’est moi » sur son perso dans le planning.' : (m.alts && m.alts.length ? 'Aussi : ' + m.alts.join(', ') : '')), cp: formatCp(m.cp), ilvl: m.ilvl || '—', since: m.since || '—',
        initials: m.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
        avatar: 'width: 56px; height: 56px; flex: 0 0 56px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 18px; background: ' + rc[0] + '; color: ' + rc[1] + '; border: 2px solid ' + rc[1],
        roleStyle: 'padding: 3px 10px; border-radius: 999px; font-size: 13px; font-weight: 600; background: ' + rc[0] + '; color: ' + rc[1],
        rankStyle: 'padding: 3px 10px; border-radius: 999px; font-size: 13px; font-weight: 600; ' + (m.rank === 'Soldat' ? 'background: #222228; color: #E7E7EA' : 'background: #261F3D; color: #C4B5FD')
      };
    })
  };
  return <View v={v} />;
}
