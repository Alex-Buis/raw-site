import { lazy, Suspense } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { AuthProvider, isOfficer, useAuth } from './lib/auth.jsx';
import Home from './pages/Home.jsx';

const P = {
  Actus: lazy(() => import('./pages/Actus.jsx')),
  Galerie: lazy(() => import('./pages/Galerie.jsx')),
  Membres: lazy(() => import('./pages/Membres.jsx')),
  Recrutement: lazy(() => import('./pages/Recrutement.jsx')),
  MaSemaine: lazy(() => import('./pages/MaSemaine.jsx')),
  Planning: lazy(() => import('./pages/Planning.jsx')),
  PvP: lazy(() => import('./pages/PvP.jsx')),
  Raids: lazy(() => import('./pages/Raids.jsx')),
  Calendrier: lazy(() => import('./pages/Calendrier.jsx')),
  Sondages: lazy(() => import('./pages/Sondages.jsx')),
  Liens: lazy(() => import('./pages/Liens.jsx')),
  Officiers: lazy(() => import('./pages/Officiers.jsx')),
  Confidentialite: lazy(() => import('./pages/Confidentialite.jsx')),
  CGU: lazy(() => import('./pages/CGU.jsx')),
  Connexion: lazy(() => import('./pages/Connexion.jsx')),
  NotFound: lazy(() => import('./pages/NotFound.jsx'))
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
        <Suspense fallback={<Loading />}>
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
        </Suspense>
      </Router>
    </AuthProvider>
  );
}
