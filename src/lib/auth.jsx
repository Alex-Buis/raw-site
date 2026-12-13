// Connexion : Discord (via /api/auth/discord) -> jeton Firebase personnalisé.
// En mode démo, on se connecte en un clic avec un compte fictif.
import { createContext, useContext, useEffect, useState } from 'react';
import { firebase, isDemo } from './db.js';

const Ctx = createContext({ user: null, ready: false });
const DEMO_KEY = 'raw-demo-user';

// Rangs de Légion -> niveau d'accès
export const RANKS = { Soldat: 1, "Officier d'élite": 2, Commandant: 3 };
export const isOfficer = (u) => !!u && (RANKS[u.rank] || 0) >= 2;

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, ready: false });
  useEffect(() => {
    if (isDemo) {
      let u = null;
      try { u = JSON.parse(localStorage.getItem(DEMO_KEY)); } catch { u = null; }
      setState({ user: u, ready: true });
      return undefined;
    }
    let stop = () => {};
    firebase().then(({ auth, au }) => {
      stop = au.onIdTokenChanged(auth, async (fu) => {
        if (!fu) { setState({ user: null, ready: true }); return; }
        const t = await fu.getIdTokenResult();
        setState({ user: { uid: fu.uid, name: t.claims.name || 'Membre', rank: t.claims.rank || 'Soldat', shown: t.claims.shown || t.claims.rank || 'Soldat' }, ready: true });
      });
    });
    return () => stop();
  }, []);
  return <Ctx.Provider value={{ ...state, setUser: (user) => setState({ user, ready: true }) }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);

export function startLogin(setUser) {
  if (isDemo) {
    const u = { uid: 'korvak', name: 'Korvak', rank: 'Commandant' };
    localStorage.setItem(DEMO_KEY, JSON.stringify(u));
    setUser(u);
    return;
  }
  window.location.href = '/api/auth/discord';
}

/** Termine la connexion quand Discord nous renvoie sur /connexion#token=... */
export async function finishLogin(token) {
  const { auth, au } = await firebase();
  const cred = await au.signInWithCustomToken(auth, token);
  const t = await cred.user.getIdTokenResult(true);
  return { uid: cred.user.uid, name: t.claims.name || 'Membre', rank: t.claims.rank || 'Soldat', shown: t.claims.shown || t.claims.rank || 'Soldat' };
}

export async function logout(setUser) {
  if (isDemo) { localStorage.removeItem(DEMO_KEY); setUser(null); return; }
  const { auth, au } = await firebase();
  await au.signOut(auth);
}

/** Jeton d'identité à envoyer aux fonctions serveur. */
export async function idToken() {
  if (isDemo) return 'demo';
  const { auth } = await firebase();
  return auth.currentUser ? auth.currentUser.getIdToken() : null;
}
