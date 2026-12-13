// Planning (raid ou PvP) de la semaine : lecture, peinture des créneaux, enregistrement différé.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { add, put, remove, useWatch } from './db.js';
import { mergeChars } from './planning.js';
import { encode, weekId } from './week.js';
import { isOfficer, useAuth } from './auth.jsx';

export function usePlanning(kind) {
  const w = weekId();
  const charDocs = useWatch('chars');
  const weekDocs = useWatch('planning/' + w + '/' + kind);
  const { user } = useAuth();
  const [local, setLocal] = useState({}); // id -> days (tableaux) pas encore enregistrés
  const [saved, setSaved] = useState(0);
  const timers = useRef({});
  const pending = useRef({});

  const chars = useMemo(() => {
    const merged = mergeChars(charDocs || [], weekDocs || []);
    return merged.map((c) => (local[c.id] ? { ...c, days: local[c.id] } : c))
      // Mes persos d'abord, puis les persos réclamés, puis ceux encore à réclamer (« C'est moi »), par ordre alphabétique.
      .sort((a, b) => rankOf(a, user) - rankOf(b, user) || a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }));
  }, [charDocs, weekDocs, local, user]);

  const canEdit = useCallback((c) => !!user && (isOfficer(user) || c.owner === user.uid), [user]);

  const flush = useCallback((id) => {
    const days = pending.current[id];
    if (!days) return;
    delete pending.current[id];
    const c = (charDocs || []).find((x) => x.id === id);
    put('planning/' + w + '/' + kind + '/' + id, { owner: c ? c.owner : user.uid, days: days.map(encode), updated: Date.now() })
      .then(() => {
        setSaved((n) => n + 1);
        setLocal((l) => { if (pending.current[id]) return l; const n = { ...l }; delete n[id]; return n; });
      })
      .catch((e) => { console.warn(e); alert("Enregistrement refusé : tu ne peux modifier que tes propres personnages."); setLocal((l) => { const n = { ...l }; delete n[id]; return n; }); });
  }, [charDocs, kind, w, user]);

  useEffect(() => () => { Object.keys(timers.current).forEach((id) => { clearTimeout(timers.current[id]); flush(id); }); }, [flush]);

  /** Change les créneaux from..to (inclus) du jour day (null = tous les jours). */
  const setSlots = useCallback((id, day, from, to, val) => {
    const c = chars.find((x) => x.id === id);
    if (!c || !canEdit(c)) return;
    const days = c.days.map((d, j) => ((day === null || j === day) ? d.map((v, k) => ((k >= from && k <= to) ? val : v)) : d));
    setDays(id, days);
  }, [chars, canEdit]); // eslint-disable-line react-hooks/exhaustive-deps

  const setDays = (id, days) => {
    setLocal((l) => ({ ...l, [id]: days }));
    pending.current[id] = days;
    clearTimeout(timers.current[id]);
    timers.current[id] = setTimeout(() => flush(id), 600);
  };

  const addChar = async ({ name, cls, cp, mode }) => {
    const id = await add('chars', { owner: user.uid, name, cls, cp: cp || '—', mode: mode || 'NH', created: Date.now() });
    return id;
  };
  const removeChar = async (c) => {
    if (!window.confirm('Retirer ' + c.name + ' du planning (raid et PvP) ?')) return;
    await remove('planning/' + w + '/raid/' + c.id).catch(() => {});
    await remove('planning/' + w + '/pvp/' + c.id).catch(() => {});
    await remove('chars/' + c.id);
  };
  const updateChar = (c, data) => put('chars/' + c.id, data);

  return { loading: charDocs === undefined || weekDocs === undefined, chars, user, canEdit, setSlots, setDays, addChar, removeChar, updateChar, saved, week: w };
}

const rankOf = (c, user) => (user && c.owner === user.uid ? 0 : c.owner === 'import' ? 2 : 1);
