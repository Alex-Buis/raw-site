import { useState } from 'react';
import View from '../views/Raids.view.jsx';
import '../views/Raids.css';
import { put, useWatch } from '../lib/db.js';
import { isOfficer, useAuth } from '../lib/auth.jsx';
import { DEFAULT_COMPO, DIFF, R, RC } from '../lib/raids.js';
import { isDemo } from '../lib/db.js';
import { roleOf } from '../lib/classes.js';
import { Btn, Input, Select } from '../components/ui.jsx';

function CompoEditor({ raid, group, slots, chars }) {
  const [rows, setRows] = useState(null);
  const cur = rows || slots.map((s) => ({ name: s.name, pos: s.pos }));
  const save = async () => {
    const list = cur.filter((r) => r.name).map((r) => {
      const c = chars.find((x) => x.name === r.name) || {};
      return { name: r.name, cls: c.cls || '', role: roleOf(c.cls || ''), pos: r.pos || '' };
    });
    await put('compos/' + raid, { [group]: list });
    setRows(null);
  };
  return (
    <details style={{ marginTop: 4 }}>
      <summary style={{ cursor: 'pointer', color: '#C4B5FD', fontWeight: 600, minHeight: 32 }}>Modifier la compo (officiers)</summary>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Select aria-label={'Joueur ' + (i + 1)} value={(cur[i] || {}).name || ''} style={{ flex: '1 1 160px', width: 'auto' }}
              onChange={(e) => { const n = cur.slice(); n[i] = { ...(n[i] || {}), name: e.target.value }; setRows(n); }}>
              <option value="">— vide —</option>
              {chars.map((c) => <option key={c.id} value={c.name}>{c.name + ' · ' + c.cls}</option>)}
            </Select>
            <Input aria-label={'Placement ' + (i + 1)} placeholder="Placement" value={(cur[i] || {}).pos || ''} style={{ flex: '2 1 200px', width: 'auto' }}
              onChange={(e) => { const n = cur.slice(); n[i] = { ...(n[i] || {}), pos: e.target.value }; setRows(n); }} />
          </div>
        ))}
        <div><Btn onClick={save}>Enregistrer la compo</Btn></div>
      </div>
    </details>
  );
}

export default function Raids() {
  const [st, setSt] = useState({ boss: 0, diff: 0, group: 'A' });
  const { user } = useAuth();
  const compos = useWatch('compos') || [];
  const chars = (useWatch('chars') || []).slice().sort((a, b) => a.name.localeCompare(b.name));
  const r = R[st.boss], d = DIFF[st.diff];
  const avail = r.ilvl[st.diff] !== null;
  const saved = compos.find((c) => c.id === r.name);
  const fallback = isDemo ? (DEFAULT_COMPO[st.boss] || DEFAULT_COMPO[0]) : { A: [], B: [] };
  const slotsRaw = saved && saved[st.group] ? saved[st.group].map((x) => [x.name, x.cls, x.role, x.pos]) : (fallback[st.group] || []);
  const tab = (on) => 'min-height: 44px; padding: 0 18px; border-radius: 10px; font-size: 15px; font-weight: 600; ' + (on ? 'border: 1px solid #A78BFA; background: #261F3D; color: #C4B5FD' : 'border: 1px solid #3C3C45; background: transparent; color: #E7E7EA');
  const pickRaid = (i) => setSt({ ...st, boss: i, diff: R[i].ilvl[2] || st.diff < 2 ? st.diff : 0 });
  const slots = slotsRaw.map((s) => ({ name: s[0], cls: s[1], role: s[2], pos: s[3], dot: 'width: 10px; height: 10px; border-radius: 999px; flex: 0 0 10px; background: ' + (RC[s[2]] || '#C4B5FD'), roleColor: 'font-size: 13px; font-weight: 600; color: ' + (RC[s[2]] || '#C4B5FD') }));
  const v = {
    raids: R.map((x, i) => ({ label: x.name, pressed: st.boss === i ? 'true' : 'false', style: tab(st.boss === i), pick: () => pickRaid(i) })),
    diffs: DIFF.map((x, i) => ({ label: x.name, pressed: st.diff === i ? 'true' : 'false', style: tab(st.diff === i) + (r.ilvl[i] === null ? '; opacity: 0.4' : ''), disabled: r.ilvl[i] === null, pick: () => { if (r.ilvl[i] !== null) setSt({ ...st, diff: i }); } })),
    groups: ['A', 'B'].map((g) => ({ label: 'Groupe ' + g, pressed: st.group === g ? 'true' : 'false', style: tab(st.group === g), pick: () => setSt({ ...st, group: g }) })),
    name: r.name, diffName: d.name, rules: avail ? d.rules : 'Pas de mode Hard pour cette expédition.', ilvl: avail ? r.ilvl[st.diff] : '—', lvl: avail ? r.lvl[st.diff] : '—', enrage: r.enrage[st.diff], group: r.group + ' joueurs',
    hasStrat: r.bosses.length > 0, noStrat: r.bosses.length === 0, hasTips: r.tips.length > 0,
    overview: R.map((x, i) => ({ name: x.name, ex: 'Niv. ' + x.lvl[0] + ' · NO ' + x.ilvl[0], co: 'Niv. ' + x.lvl[1] + ' · NO ' + x.ilvl[1], hd: x.ilvl[2] ? 'NO ' + x.ilvl[2] : 'Indisponible', hdStyle: x.ilvl[2] ? 'color: #EE9A78; font-weight: 600' : 'color: #8E8E98', grp: x.group, pick: () => pickRaid(i), rowStyle: st.boss === i ? 'background: #201B33' : '' })),
    diffStyle: 'padding: 3px 10px; border-radius: 999px; font-size: 13px; font-weight: 700; background: #222228; color: ' + d.tone,
    slots: slots.length ? slots : [{ name: 'Compo pas encore faite', cls: '', role: '', pos: 'Les officiers la remplissent à partir du planning.', dot: 'display: none', roleColor: '' }],
    compoEditor: isOfficer(user) ? <CompoEditor key={r.name + st.group} raid={r.name} group={st.group} slots={slots} chars={chars} /> : null,
    bosses: r.bosses.map((b, i) => ({ n: i + 1, name: b.name, tag: b.tag, note: b.hard, mech: b.mech.map((m) => ({ t: m })) })),
    tips: r.tips.map((t) => ({ role: t[0], text: t[1], color: 'font-weight: 700; font-size: 14px; color: ' + RC[t[0]] }))
  };
  return <View v={v} />;
}
