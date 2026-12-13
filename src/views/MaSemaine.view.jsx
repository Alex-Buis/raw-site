// Ma semaine : reprise de la maquette, branchée sur le planning et le profil du membre.
import { Link } from 'react-router-dom';
import { css } from '../lib/css.js';

const card = { background: '#17171B', border: '1px solid #2A2A31', borderRadius: 14, padding: 16 };

export default function ViewMaSemaine({ v }) {
  return (
    <>
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 8px', display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
        <div aria-hidden="true" style={css(v.avatarStyle)}>{v.initial}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: '1 1 300px' }}>
          <span style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#4ADE80', fontWeight: 600 }}>Ma semaine</span>
          <h1 style={{ margin: 0, fontFamily: 'Chakra Petch, sans-serif', fontSize: 42, color: '#F4F4F5' }}>Salut {v.name}</h1>
          <span style={{ color: '#C4C4CC' }}>{v.sub}</span>
        </div>
        <Link to="/planning" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 48, padding: '0 22px', borderRadius: 10, background: '#A78BFA', color: '#0E0E11', textDecoration: 'none', fontWeight: 700 }}>Modifier mes dispos</Link>
      </section>

      {v.party ? (
        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 24px 0' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 18px', alignItems: 'center', padding: '16px 18px', borderRadius: 12, background: '#1E1933', border: '1px solid #3B3157' }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C4B5FD" strokeWidth="2" aria-hidden="true"><path d="M5.8 11.3 2 22l10.7-3.8M4 3h.01M22 8h.01M15 2h.01M22 20h.01M22 2l-2.2.7a2.9 2.9 0 0 0-1.9 3.2c.1.9-.6 1.6-1.4 1.6h-.4c-.9 0-1.6.6-1.8 1.4L14 10" /><path d="m22 13-1-.3c-.9-.2-1.8.3-2.1 1.2-.3.9-1.2 1.4-2.1 1.2L16 15" /><path d="M11 2l.3 1c.2.9-.3 1.8-1.2 2.1-.9.3-1.4 1.2-1.2 2.1L9 8" /><path d="M9.6 14.4C7.7 12.5 6.1 11.6 5.5 12.1s.4 2.2 2.3 4.1 3.5 2.9 4.1 2.3-.4-2.2-2.3-4.1Z" /></svg>
            <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column' }}>
              <strong style={{ color: '#F4F4F5' }}>{v.party}</strong>
              <span style={{ color: '#C4C4CC', fontSize: 14 }}>On compte la date d'arrivée dans la guilde, jamais la date de naissance.</span>
            </div>
          </div>
        </section>
      ) : null}

      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 24px 0' }}>
        {v.missing ? (
          <div role="status" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', padding: '16px 18px', borderRadius: 12, background: '#2E1F1A', border: '1px solid #7A4A36' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EE9A78" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 7v5l3 2" /></svg>
            <div style={{ flex: '1 1 360px', display: 'flex', flexDirection: 'column' }}>
              <strong style={{ color: '#F4D3C6' }}>{v.missing}</strong>
              <span style={{ color: '#E7C9BD', fontSize: 15 }}>Indique tes horaires ou ton absence avant mardi 23h59, pour que les officiers puissent faire les groupes.</span>
            </div>
            <Link to="/planning" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 16px', borderRadius: 8, background: '#EE9A78', color: '#0E0E11', textDecoration: 'none', fontWeight: 700, fontSize: 14 }}>Remplir maintenant</Link>
            <button type="button" onClick={v.absent} style={{ minHeight: 44, padding: '0 16px', borderRadius: 8, border: '1px solid #7A4A36', background: 'transparent', color: '#F4D3C6', fontWeight: 600, fontSize: 14 }}>Je serai absent·e</button>
          </div>
        ) : (
          <div role="status" style={{ padding: '14px 18px', borderRadius: 12, background: '#17171B', border: '1px solid #2A2A31', color: '#C4C4CC' }}>{v.doneText}</div>
        )}
      </section>

      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 24px 0' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {v.stats.map((s) => (
            <div key={s.label} style={{ ...card, flex: '1 1 160px' }}>
              <div style={{ fontSize: 13, color: '#A1A1AA' }}>{s.label}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>Ma semaine jour par jour</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
          {v.days.map((d) => (
            <div key={d.day} style={{ ...card, border: '1px solid ' + (d.today ? '#A78BFA' : '#2A2A31'), display: 'flex', flexDirection: 'column', gap: 12, opacity: d.past ? 0.6 : 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{d.day}</div>
                  <div style={{ fontSize: 13, color: '#A1A1AA' }}>{d.date}</div>
                </div>
                {d.today ? <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: '#261F3D', color: '#C4B5FD' }}>Aujourd'hui</span> : null}
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#A1A1AA' }}>Mes dispos</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: d.dispoColor }}>{d.dispo}</div>
              </div>
              {d.outings.length ? d.outings.map((o, i) => (
                <div key={i} style={{ borderRadius: 10, background: '#0E0E11', padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: o.color }}>{o.kind}</span>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{o.title}</span>
                  <span style={{ fontSize: 13, color: '#A1A1AA' }}>{o.sub}</span>
                </div>
              )) : <span style={{ fontSize: 13, color: '#8E8E98' }}>Pas de sortie prévue</span>}
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px 0' }}>{v.profile}</section>

      {v.canInstall ? (
        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 24px 0' }}>
          <div style={{ ...card, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
            <img src="/icon-180.png" width="48" height="48" alt="" style={{ borderRadius: 12 }} />
            <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column' }}>
              <strong>Installe RAW sur ton téléphone</strong>
              <span style={{ color: '#C4C4CC', fontSize: 14 }}>Le planning s'ouvre en un tap depuis ton écran d'accueil, comme une appli. Sur iPhone : Partager puis « Sur l'écran d'accueil ».</span>
            </div>
            <button type="button" onClick={v.install} style={{ minHeight: 44, padding: '0 16px', borderRadius: 10, border: '1px solid #A78BFA', background: 'transparent', color: '#C4B5FD', fontWeight: 700 }}>Installer l'appli</button>
          </div>
        </section>
      ) : null}

      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 24px 80px' }}>
        <div style={{ ...card, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
          <div style={{ flex: '1 1 360px', display: 'flex', flexDirection: 'column' }}>
            <strong>Mes données</strong>
            <span style={{ color: '#C4C4CC', fontSize: 14 }}>{"Le site ne garde que ton pseudo, ta classe, tes dispos et ta date d'arrivée. "}<Link to="/confidentialite">En savoir plus</Link></span>
          </div>
          <button type="button" onClick={v.download} style={{ minHeight: 44, padding: '0 16px', borderRadius: 10, border: '1px solid #3C3C45', background: 'transparent', color: '#E7E7EA', fontWeight: 600 }}>Télécharger mes données</button>
          <button type="button" onClick={v.erase} style={{ minHeight: 44, padding: '0 16px', borderRadius: 10, border: '1px solid #7A4A36', background: 'transparent', color: '#EE9A78', fontWeight: 600 }}>Supprimer mon profil</button>
        </div>
      </section>
    </>
  );
}
