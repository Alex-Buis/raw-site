import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import View from '../views/Recrutement.view.jsx';
import { add, isDemo, usePublicMembers, useWatch } from '../lib/db.js';
import { useAuth } from '../lib/auth.jsx';
import { CLASSES, CLASS_NAMES, DEFAULT_TARGETS } from '../lib/classes.js';
import { todayIso } from '../lib/format.js';
import { classCounts } from '../lib/summary.js';

const chip = (bg, fg) => 'display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 13px; font-weight: 600; background: ' + bg + '; color: ' + fg;

/** Vérifications du formulaire (les mêmes sont refaites côté serveur). */
export function checkApplication(d) {
  const err = [];
  if (!/^[A-Za-zÀ-ÿ]{3,16}$/.test(d.name)) err.push('Nom du personnage : 3 à 16 lettres.');
  if (!/^[a-z0-9._]{2,32}$/.test(d.discord)) err.push('Pseudo Discord : minuscules, chiffres, point ou tiret bas.');
  if (!CLASS_NAMES.includes(d.cls)) err.push('Choisis ta classe.');
  if (!d.days.length) err.push('Coche au moins un soir disponible.');
  if (d.msg.length < 20) err.push('Ton message doit faire au moins 20 caractères.');
  if (/https?:\/\//i.test(d.msg)) err.push('Pas de lien dans le message, merci.');
  return err;
}

export default function Recrutement() {
  const [params] = useSearchParams();
  const [st, setSt] = useState({ sent: false, errors: [], busy: false });
  const t0 = useRef(Date.now());
  const { user } = useAuth();
  const targets = useWatch('settings/targets');
  const demoChars = useWatch(isDemo ? 'chars' : null);
  const [remote, setRemote] = useState(null);
  useEffect(() => {
    if (isDemo) return;
    fetch('/api/summary').then((r) => (r.ok ? r.json() : null)).then((s) => setRemote(s && s.classes)).catch(() => {});
  }, []);

  const needs = useMemo(() => {
    const list = remote || classCounts(demoChars || [], targets);
    return CLASSES.map((c) => {
      const x = list.find((y) => y.name === c.name) || { count: 0, target: 0 };
      const open = Math.max(0, x.target - x.count);
      const [status, style, rank] = open >= 2 ? ['Priorité haute', chip('#22392A', '#9BD39B'), 0]
        : open === 1 ? ['Ouvert', chip('#1F2E40', '#7FB2E5'), 1] : ['Complet', chip('#222228', '#A1A1AA'), 2];
      return { ...c, open, status, style, rank };
    }).sort((a, b) => a.rank - b.rank);
  }, [remote, demoChars, targets]);

  const submit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget, el = f.elements;
    if (el.website && el.website.value) return; // piège à robots : on ignore sans rien dire
    const d = {
      name: (el.perso.value || '').trim(), discord: (el.discord.value || '').trim(), cls: el.classe.value,
      cp: (el.cp.value || '').trim(), mode: (f.querySelector('input[name="m"]:checked') || {}).value || '',
      days: [...f.querySelectorAll('input[name="d"]:checked')].map((x) => x.value), msg: (el.msg.value || '').trim(),
      consent: el.consent.checked, website: el.website ? el.website.value : '', elapsed: Date.now() - t0.current
    };
    const err = checkApplication(d);
    if (d.elapsed < 3000) err.unshift('Envoi trop rapide : relis ta candidature puis renvoie-la.');
    if (err.length) { setSt({ ...st, errors: err }); return; }
    setSt({ ...st, busy: true, errors: [] });
    try {
      if (isDemo) {
        await add('applications', { name: d.name, discord: d.discord, cls: d.cls, cp: d.cp, ilvl: '', mode: d.mode, days: d.days, msg: d.msg, date: todayIso(), status: 'contact', trialEnd: '' });
      } else {
        const r = await fetch('/api/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
        if (!r.ok) {
          const j = await r.json().catch(() => ({}));
          setSt({ sent: false, busy: false, errors: j.errors || ['Envoi impossible pour le moment, réessaie dans un instant.'] });
          return;
        }
      }
      setSt({ sent: true, busy: false, errors: [] });
    } catch {
      setSt({ sent: false, busy: false, errors: ['Envoi impossible pour le moment, réessaie dans un instant.'] });
    }
  };

  const cls = params.get('classe');
  const v = {
    sent: st.sent, notSent: !st.sent, busy: st.busy,
    hasErrors: st.errors.length > 0, errors: st.errors.map((t) => ({ t })),
    classe: CLASS_NAMES.includes(cls) ? cls : '',
    needs, submit,
    reset: () => { t0.current = Date.now(); setSt({ sent: false, errors: [], busy: false }); }
  };
  return <View v={v} />;
}
