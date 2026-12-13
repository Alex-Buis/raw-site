import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { isOfficer, logout, useAuth } from '../lib/auth.jsx';
import { isDemo, resetDemo } from '../lib/db.js';
import { getConsent, setConsent } from '../lib/consent.js';
import meta from '../lib/meta.json';

const ROUTE_META = {
  '/': 'Main', '/actus': 'Actus', '/galerie': 'Galerie', '/membres': 'Membres', '/recrutement': 'Recrutement', '/profil': 'Profil',
  '/ma-semaine': 'MaSemaine', '/planning': 'Planning', '/pvp': 'PvP', '/compos': 'Raids', '/calendrier': 'Calendrier',
  '/sondages': 'Sondages', '/liens': 'Liens', '/officiers': 'Officiers', '/confidentialite': 'Confidentialite',
  '/cgu': 'CGU', '/connexion': 'Connexion'
};

function setMeta(name, content, attr = 'name') {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
  el.setAttribute('content', content);
}

function Seal() {
  const ticks = [];
  for (let a = 0; a < 360; a += 10) ticks.push(<line key={a} x1="100" y1="8" x2="100" y2={a % 30 === 0 ? 18 : 14} transform={`rotate(${a} 100 100)`} />);
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="100" cy="100" r="94" /><circle cx="100" cy="100" r="76" />{ticks}
        <polygon points="100.0,24.0 165.8,62.0 165.8,138.0 100.0,176.0 34.2,138.0 34.2,62.0" />
        <polygon points="138.0,34.2 176.0,100.0 138.0,165.8 62.0,165.8 24.0,100.0 62.0,34.2" />
        <circle cx="100" cy="100" r="40" />
        <polygon points="100.0,60.0 134.6,120.0 65.4,120.0" /><polygon points="134.6,80.0 100.0,140.0 65.4,80.0" />
      </g>
    </svg>
  );
}

function Snow() {
  const flakes = useMemo(() => {
    let s = 7;
    const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    return Array.from({ length: 34 }, (_, i) => {
      const size = 2 + Math.floor(r() * 4);
      return (
        <span key={i} style={{
          left: (r() * 100).toFixed(1) + '%', width: size, height: size,
          animationDuration: (10 + r() * 12).toFixed(1) + 's, ' + (3 + r() * 3).toFixed(1) + 's',
          animationDelay: '-' + (r() * 20).toFixed(1) + 's, -' + (r() * 6).toFixed(1) + 's',
          opacity: (0.25 + r() * 0.45).toFixed(2)
        }} />
      );
    });
  }, []);
  return <div className="snow" aria-hidden="true">{flakes}</div>;
}

const nl = ({ isActive }) => 'nl' + (isActive ? ' on' : '');

export default function Layout() {
  // Le voile de l'animation d'ouverture est retiré au bout de 2 s, même si l'animation CSS ne s'est pas jouée.
  const [intro, setIntro] = useState(true);
  useEffect(() => { const t = setTimeout(() => setIntro(false), 2000); return () => clearTimeout(t); }, []);
  const { user, setUser } = useAuth();
  const loc = useLocation();
  const [consent, setC] = useState(getConsent());
  const first = useRef(true);

  useEffect(() => {
    const key = ROUTE_META[loc.pathname] || '404';
    const m = meta[key];
    document.title = m.title;
    setMeta('description', m.description);
    setMeta('robots', m.robots);
    setMeta('og:title', m.title, 'property');
    setMeta('og:description', m.description, 'property');
    if (!loc.hash) window.scrollTo(0, 0);
    else setTimeout(() => document.getElementById(loc.hash.slice(1))?.scrollIntoView(), 50);
    if (!first.current) document.getElementById('contenu')?.focus({ preventScroll: true });
    first.current = false;
  }, [loc.pathname, loc.hash]);

  const choose = (v) => { setConsent(v); setC(getConsent()); };

  return (
    <div style={{ minHeight: '100vh', background: '#0E0E11', color: '#E7E7EA', fontFamily: 'Inter, system-ui, sans-serif', fontSize: 16, lineHeight: 1.5, display: 'flex', flexDirection: 'column' }}>
      {intro ? <div className="tp" aria-hidden="true"><div className="tp-seal"><Seal /></div><div className="tp-flash" /></div> : null}
      <Snow />
      <a href="#contenu" className="skip">Aller au contenu</a>
      {isDemo ? (
        <div role="note" style={{ background: '#261F3D', color: '#C4B5FD', fontSize: 13, textAlign: 'center', padding: '6px 16px' }}>
          Version de démonstration : données fictives, enregistrées seulement dans ton navigateur.{' '}
          <button type="button" onClick={() => { resetDemo(); }} style={{ background: 'none', border: 'none', color: '#4ADE80', textDecoration: 'underline', fontSize: 13, padding: 0 }}>Remettre à zéro</button>
        </div>
      ) : null}
      <header style={{ background: '#09090B', borderBottom: '1px solid #2A2A31' }}>
        <nav aria-label="Navigation principale" style={{ maxWidth: 1360, margin: '0 auto', padding: '10px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 20px' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginRight: 'auto', minHeight: 44 }}>
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 2 30 16 16 30 2 16Z" stroke="#A78BFA" strokeWidth="2.5" strokeLinejoin="round" /><path d="M10.5 19.5 16 11l5.5 8.5" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span style={{ fontFamily: 'Chakra Petch, sans-serif', fontWeight: 700, fontSize: 24, color: '#F4F4F5', letterSpacing: '0.22em' }}>RAW</span>
          </Link>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <NavLink className={nl} to="/" end>Accueil</NavLink>
            <NavLink className={nl} to="/actus">Actus</NavLink>
            {/* Galerie masquée tant qu'elle n'a pas de vraies photos (page toujours accessible via /galerie). */}
            <NavLink className={nl} to="/membres">Membres</NavLink>
            <NavLink className={nl} to="/recrutement">Recrutement</NavLink>
          </div>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Link to="/profil" title="Mon profil et mes persos" style={{ fontSize: 14, color: '#C4C4CC', textDecoration: 'none' }}><strong style={{ color: '#F4F4F5' }}>{user.name}</strong> · {user.shown || user.rank}</Link>
              <button type="button" onClick={() => logout(setUser)} style={{ minHeight: 44, padding: '0 14px', border: '1px solid #3C3C45', borderRadius: 8, background: 'transparent', color: '#E7E7EA', fontSize: 14, fontWeight: 600 }}>Déconnexion</button>
            </div>
          ) : (
            <Link to="/connexion" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, boxSizing: 'border-box', padding: '0 16px', border: '1px solid #A78BFA', borderRadius: 8, color: '#A78BFA', textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>Connexion</Link>
          )}
        </nav>
        <nav aria-label="Espace membres" style={{ background: '#121215', borderTop: '1px solid #2A2A31' }}>
          <div style={{ maxWidth: 1360, margin: '0 auto', padding: '4px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 16px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#A1A1AA', marginRight: 6 }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A1A1AA" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>Espace membres</span>
              <NavLink className={nl} to="/ma-semaine">Ma semaine</NavLink>
              <NavLink className={nl} to="/planning">Planning raid</NavLink>
              <NavLink className={nl} to="/pvp">PvP</NavLink>
              <NavLink className={nl} to="/compos">Compos & strats</NavLink>
              <NavLink className={nl} to="/calendrier">Calendrier</NavLink>
              <NavLink className={nl} to="/sondages">Sondages</NavLink>
              <NavLink className={nl} to="/liens">Liens utiles</NavLink>
            </div>
            {!user || isOfficer(user) ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', marginLeft: 'auto', paddingLeft: 14, borderLeft: '1px solid #2A2A31' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#A1A1AA', marginRight: 6 }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" /></svg>Officiers</span>
                <NavLink className={nl} to="/officiers">Recrues & Légion</NavLink>
              </div>
            ) : null}
          </div>
        </nav>
      </header>
      <main id="contenu" tabIndex={-1} style={{ flex: '1 0 auto', outline: 'none' }}>
        <Outlet />
      </main>
      <footer style={{ borderTop: '1px solid #2A2A31', background: '#09090B' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px', display: 'flex', flexWrap: 'wrap', gap: '12px 32px', justifyContent: 'space-between', color: '#A1A1AA', fontSize: 14 }}>
          <span style={{ fontFamily: 'Chakra Petch, sans-serif', fontWeight: 700, letterSpacing: '0.22em', color: '#F4F4F5' }}>RAW</span>
          <span>Guilde Asmodienne · Odar · le planning se remet à zéro chaque mercredi à 8h</span>
          <span style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <Link to="/confidentialite">Confidentialité (RGPD)</Link>
            <Link to="/cgu">Conditions d'utilisation</Link>
            <button type="button" onClick={() => { setConsent(null); setC(null); }} style={{ background: 'none', border: 'none', padding: 0, color: '#A78BFA', textDecoration: 'underline', fontSize: 14 }}>Cookies</button>
          </span>
        </div>
      </footer>
      {consent === null ? (
        <div className="ckb" role="region" aria-label="Cookies">
          <div className="ckb-in">
            <p style={{ margin: 0, flex: '1 1 380px', color: '#C4C4CC', fontSize: 14 }}><strong style={{ color: '#F4F4F5' }}>Pas de pistage ici.</strong> Le site n'utilise que le stockage technique nécessaire à ta connexion. Les stats de visite (anonymes) et le Discord intégré ne se chargent qu'avec ton accord. <Link to="/confidentialite">En savoir plus</Link></p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="ckbtn" onClick={() => choose(false)}>Tout refuser</button>
              <button type="button" className="ckbtn" onClick={() => choose(true)}>Tout accepter</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
