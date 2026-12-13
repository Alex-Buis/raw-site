import { Component, lazy, Suspense } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { AuthProvider, isOfficer, useAuth } from './lib/auth.jsx';
import Home from './pages/Home.jsx';

// Après une mise à jour du site, un onglet resté ouvert peut demander un fichier qui n'existe plus :
// on recharge la page une fois pour récupérer la nouvelle version.
const page = (load) => lazy(() => load().then((m) => { sessionStorage.removeItem('raw-reload'); return m; }).catch((err) => {
  if (!sessionStorage.getItem('raw-reload')) { sessionStorage.setItem('raw-reload', '1'); window.location.reload(); return new Promise(() => {}); }
  throw err;
}));

/** Si une page plante, on propose de recharger au lieu d'afficher une page vide. */
class Oops extends Component {
  constructor(p) { super(p); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <div style={{ padding: '80px 24px', textAlign: 'center', color: '#C4C4CC' }}>
        <p>La page n'a pas pu s'afficher.</p>
        <button type="button" onClick={() => { sessionStorage.removeItem('raw-reload'); window.location.reload(); }} style={{ minHeight: 44, padding: '0 18px', borderRadius: 10, border: '1px solid #A78BFA', background: 'transparent', color: '#C4B5FD', fontWeight: 700 }}>Recharger</button>
      </div>
    );
  }
}

const P = {
  Actus: page(() => import('./pages/Actus.jsx')),
  Galerie: page(() => import('./pages/Galerie.jsx')),
  Membres: page(() => import('./pages/Membres.jsx')),
  Recrutement: page(() => import('./pages/Recrutement.jsx')),
  MaSemaine: page(() => import('./pages/MaSemaine.jsx')),
  Profil: page(() => import('./pages/Profil.jsx')),
  Planning: page(() => import('./pages/Planning.jsx')),
  PvP: page(() => import('./pages/PvP.jsx')),
  Raids: page(() => import('./pages/Raids.jsx')),
  Calendrier: page(() => import('./pages/Calendrier.jsx')),
  Sondages: page(() => import('./pages/Sondages.jsx')),
  Liens: page(() => import('./pages/Liens.jsx')),
  Officiers: page(() => import('./pages/Officiers.jsx')),
  Confidentialite: page(() => import('./pages/Confidentialite.jsx')),
  CGU: page(() => import('./pages/CGU.jsx')),
  Connexion: page(() => import('./pages/Connexion.jsx')),
  NotFound: page(() => import('./pages/NotFound.jsx'))
};

const Loading = () => <div style={{ padding: '80px 24px', textAlign: 'center', color: '#A1A1AA' }}>Chargement…</div>;

/** Pages réservées : membres connectés (ou officiers). */
function Guard({ officer, children }) {
  const { user, ready } = useAuth();
  const loc = useLocation();
  if (!ready) return <Loading />;
  if (!user) return <Navigate to={'/connexion?retour=' + encodeURIComponent(loc.pathname)} replace />;
  if (officer && !isOfficer(user)) return <Navigate to="/ma-semaine" replace />;
  return children;
}

const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter;

export default function App() {
  const m = (C, officer) => <Guard officer={officer}><C /></Guard>;
  return (
    <AuthProvider>
      <Router>
        <Oops><Suspense fallback={<Loading />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="actus" element={<P.Actus />} />
              <Route path="galerie" element={<P.Galerie />} />
              <Route path="membres" element={<P.Membres />} />
              <Route path="recrutement" element={<P.Recrutement />} />
              <Route path="connexion" element={<P.Connexion />} />
              <Route path="confidentialite" element={<P.Confidentialite />} />
              <Route path="cgu" element={<P.CGU />} />
              <Route path="ma-semaine" element={m(P.MaSemaine)} />
              <Route path="profil" element={m(P.Profil)} />
              <Route path="planning" element={m(P.Planning)} />
              <Route path="pvp" element={m(P.PvP)} />
              <Route path="compos" element={m(P.Raids)} />
              <Route path="calendrier" element={m(P.Calendrier)} />
              <Route path="sondages" element={m(P.Sondages)} />
              <Route path="liens" element={m(P.Liens)} />
              <Route path="officiers" element={m(P.Officiers, true)} />
              <Route path="*" element={<P.NotFound />} />
            </Route>
          </Routes>
        </Suspense></Oops>
      </Router>
    </AuthProvider>
  );
}
