import { useEffect, useRef, useState } from 'react';
import View from '../views/Sondages.view.jsx';
import '../views/Sondages.css';
import { add, isDemo, put, useWatch } from '../lib/db.js';
import { idToken, isOfficer, useAuth } from '../lib/auth.jsx';
import { frDateIso, sortByDateDesc } from '../lib/format.js';

const DAYN = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const closeLabel = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return DAYN[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' à ' + d.getHours() + 'h' + (d.getMinutes() ? String(d.getMinutes()).padStart(2, '0') : '');
};

/** Résultat d'un sondage à partir des votes. */
export function tally(poll, votes) {
  const counts = Object.fromEntries((poll.options || []).map((o) => [o.k, 0]));
  (votes || []).forEach((x) => { if (x.k in counts) counts[x.k]++; });
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const max = Math.max(0, ...Object.values(counts));
  const leader = (poll.options || []).find((o) => counts[o.k] === max && max > 0);
  return { counts, total, max, leader };
}

export default function Sondages() {
  const { user } = useAuth();
  const officer = isOfficer(user);
  const polls = sortByDateDesc((useWatch('polls') || []).map((p) => ({ ...p, date: p.created })));
  const now = Date.now();
  const current = polls.find((p) => p.open && (!p.closeAt || new Date(p.closeAt).getTime() > now)) || polls.find((p) => p.open);
  const votes = useWatch(current ? 'polls/' + current.id + '/votes' : null) || [];
  const [toast, setToast] = useState(null);
  const seen = useRef(null);
  const [sending, setSending] = useState(false);

  // Petit message quand quelqu'un d'autre vote pendant qu'on regarde
  useEffect(() => {
    const map = Object.fromEntries(votes.map((x) => [x.id, x.k]));
    if (seen.current && current) {
      const changed = votes.find((x) => x.id !== user.uid && seen.current[x.id] !== x.k);
      if (changed) {
        const opt = (current.options || []).find((o) => o.k === changed.k);
        setToast((t) => ({ text: changed.name + ' vient de voter ' + (opt ? opt.label : ''), k: changed.k, tick: (t ? t.tick : 0) + 1 }));
      }
    }
    seen.current = map;
  }, [votes]); // eslint-disable-line react-hooks/exhaustive-deps

  const p = current || { options: [] };
  const { counts, total, max, leader } = tally(p, votes);
  const mine = (votes.find((x) => x.id === user.uid) || {}).k || null;
  const expired = p.closeAt && new Date(p.closeAt).getTime() <= now;

  const closePoll = async () => {
    if (!current) return;
    setSending(true);
    try {
      if (isDemo) {
        await put('polls/' + current.id, { open: false, sent: true, closedAt: new Date().toISOString().slice(0, 10), result: leader ? leader.label + ' · ' + max + ' votes sur ' + total : 'Aucun vote', total });
      } else {
        const r = await fetch('/api/poll-close', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (await idToken()) }, body: JSON.stringify({ id: current.id }) });
        if (!r.ok) alert('La clôture a échoué. Réessaie dans un instant.');
      }
    } finally { setSending(false); }
  };

  const v = {
    isOfficer: officer,
    hasPoll: !!current,
    question: p.question || '',
    by: p.by || 'un officier',
    statusLine: expired ? 'Clôture en cours' : 'En cours' + (p.closeAt ? ' · clôture ' + closeLabel(p.closeAt) : ''),
    toast: toast ? toast.text : '', hasToast: !!toast,
    toastStyle: 'display: inline-flex; align-items: center; gap: 8px; font-size: 14px; color: #C4C4CC; animation: ' + (toast && toast.tick % 2 ? 'toastA' : 'toastB') + ' 3.6s ease-out both',
    total, voted: mine !== null, notVoted: mine === null,
    leader: leader ? leader.label : 'personne pour l’instant', leaderVotes: max,
    options: (p.options || []).map((o) => {
      const n = counts[o.k] || 0, pct = total ? Math.round((n / total) * 100) : 0, isMine = mine === o.k, top = n === max && max > 0;
      return {
        label: o.label, n, pct: pct + ' %', pressed: isMine ? 'true' : 'false',
        bump: toast && toast.k === o.k ? 'display: inline-block; animation: ' + (toast.tick % 2 ? 'bumpA' : 'bumpB') + ' .6s ease-out' : 'display: inline-block',
        pick: () => { if (!expired) put('polls/' + current.id + '/votes/' + user.uid, { k: o.k, name: user.name, at: Date.now() }); },
        btnStyle: 'transition: border-color .3s, background .3s, box-shadow .4s; ' + (top ? 'box-shadow: 0 0 0 1px rgba(74,222,128,.35), 0 0 18px rgba(74,222,128,.12); ' : '') + 'width: 100%; min-height: 56px; padding: 10px 14px; border-radius: 12px; text-align: left; display: flex; flex-direction: column; gap: 6px; color: #E7E7EA; font-size: 15px; ' + (isMine ? 'border: 1px solid #A78BFA; background: #201B33' : 'border: 1px solid #2A2A31; background: #0E0E11'),
        barStyle: 'transition: width .8s cubic-bezier(.2,.9,.2,1), background .4s; height: 8px; border-radius: 999px; width: ' + pct + '%; background: ' + (top ? '#4ADE80' : '#A78BFA')
      };
    }),
    discordPressed: p.discord ? 'true' : 'false',
    discordToggle: () => current && put('polls/' + current.id, { discord: !p.discord }),
    switchStyle: 'flex: 0 0 52px; width: 52px; height: 30px; border-radius: 999px; border: none; padding: 3px; display: flex; ' + (p.discord ? 'background: #4ADE80; justify-content: flex-end' : 'background: #3C3C45; justify-content: flex-start'),
    sendNow: closePoll, sent: sending, notSent: !sending,
    create: async (e) => {
      e.preventDefault();
      const f = e.currentTarget, el = f.elements;
      const options = el.opts.value.split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 8).map((label, i) => ({ k: 'o' + i, label }));
      if (options.length < 2) { alert('Il faut au moins deux choix, un par ligne.'); return; }
      if (current && !window.confirm('Un sondage est déjà en cours. Le remplacer ? (il sera clôturé)')) return;
      if (current) await closePoll();
      await add('polls', { question: el.q.value.trim(), options, open: true, closeAt: new Date(el.close.value).toISOString(), discord: true, sent: false, by: user.name, created: new Date().toISOString().slice(0, 10) });
      f.reset();
    },
    closed: polls.filter((x) => x !== current && !x.open).map((x) => ({ id: x.id, question: x.question, result: x.result || '—', when: 'Clos le ' + frDateIso(x.closedAt || x.created) }))
  };
  return <View v={v} />;
}
