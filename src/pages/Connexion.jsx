import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import View from '../views/Connexion.view.jsx';
import '../views/Connexion.css';
import { finishLogin, startLogin, useAuth } from '../lib/auth.jsx';
import { keyHint } from '../lib/db.js';

const ERRORS = {
  role: "Ton compte Discord n'a pas le rôle AION sur notre serveur. Demande-le à un officier, puis réessaie.",
  guild: "Ton compte Discord n'est pas sur le serveur RAW. Rejoins-le d'abord, puis réessaie.",
  state: 'La connexion a expiré. Réessaie.',
  denied: 'Connexion annulée sur Discord.',
  server: 'Le serveur n’a pas pu terminer la connexion. Réessaie dans un instant.'
};

export default function Connexion() {
  const { user, ready, setUser } = useAuth();
  const [params] = useSearchParams();
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const etape = params.get('etape');
  const [error, setError] = useState(ERRORS[params.get('erreur')] ? ERRORS[params.get('erreur')] + (etape ? ' (code : ' + etape + ')' : '') : '');
  const retour = params.get('retour') || sessionStorage.getItem('raw-retour') || '/ma-semaine';

  // Retour de Discord : /connexion#token=...
  useEffect(() => {
    const m = window.location.hash.match(/token=([^&]+)/);
    if (!m) return;
    history.replaceState(null, '', window.location.pathname);
    setBusy(true);
    finishLogin(decodeURIComponent(m[1]))
      .then((u) => { setUser(u); sessionStorage.removeItem('raw-retour'); nav(retour, { replace: true }); })
      .catch((e) => setError(ERRORS.server + ' (code : site-' + ((e && e.code) || 'erreur') + ' · clé ' + keyHint + ')'))
      .finally(() => setBusy(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const v = {
    idle: ready && !busy && !user,
    busy: busy || !ready,
    ok: ready && !busy && !!user,
    error,
    welcome: user ? 'Bienvenue ' + user.name + ' ! Rôle trouvé : ' + user.rank + '.' : '',
    login: () => {
      setError('');
      sessionStorage.setItem('raw-retour', retour);
      setBusy(true);
      startLogin((u) => { setUser(u); setBusy(false); nav(retour, { replace: true }); });
    }
  };
  return <View v={v} />;
}
