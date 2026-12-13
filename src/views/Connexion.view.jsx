// Généré depuis la maquette (Connexion.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { css } from '../lib/css.js';

export default function ViewConnexion({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "64px 24px 80px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
      {" "}
      <div style={{ flex: "1 1 380px", background: "#17171B", border: "1px solid #3B3157", borderRadius: "18px", padding: "32px", display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start" }}>
        {" "}
        <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#4ADE80", fontWeight: "600" }}>
          Espace membres
        </span>
        {" "}
        <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "40px", color: "#F4F4F5" }}>
          Connexion
        </h1>
        {" "}
        <p style={{ margin: "0", color: "#C4C4CC" }}>
          {"Connecte-toi avec ton compte Discord. Pas de mot de passe à créer : si tu as le rôle "}
          <strong style={{ color: "#C4B5FD" }}>
            AION
          </strong>
          {" sur notre serveur, tu entres directement."}
        </p>
        {" "}
        {v.idle ? (
          <>
          <button type="button" onClick={v.login} style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "52px", padding: "0 24px", border: "none", borderRadius: "12px", background: "#5865F2", color: "#FFFFFF", fontSize: "16px", fontWeight: "700" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
              <path d="M19.6 5.2A17 17 0 0 0 15.4 4l-.5 1a15.7 15.7 0 0 0-5.8 0l-.5-1a17 17 0 0 0-4.2 1.3C1.7 9.2 1 13.1 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.4 0l.4.3-1.7.8 1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.5-.7-8.4-2.6-11.8ZM8.5 14.6c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Zm7 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Z" />
            </svg>
            Se connecter avec Discord
          </button>
          </>
        ) : null}
        {" "}
        {v.busy ? (
          <>
          <span role="status" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", color: "#C4C4CC" }}>
            <span className="spin" aria-hidden="true" />
            Vérification de ton rôle sur le Discord RAW…
          </span>
          </>
        ) : null}
        {" "}
        {v.error ? (
          <p role="alert" style={{ margin: 0, padding: "12px 14px", borderRadius: "10px", background: "#2E1F1A", color: "#EE9A78" }}>
            {v.error}
          </p>
        ) : null}
        {v.ok ? (
          <>
          <div role="status" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ color: "#4ADE80", fontWeight: "700" }}>
              {v.welcome}
            </span>
            <Link to="/ma-semaine" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 22px", borderRadius: "10px", background: "#A78BFA", color: "#0E0E11", textDecoration: "none", fontWeight: "700", alignSelf: "flex-start" }}>
              Ouvrir ma semaine →
            </Link>
          </div>
          </>
        ) : null}
        {" "}
        <p style={{ margin: "0", fontSize: "13px", color: "#A1A1AA" }}>
          {"On ne lit que ton pseudo, ton avatar et tes rôles sur le serveur RAW. Jamais tes messages ni ton e-mail. "}
          <Link to="/confidentialite">
            Confidentialité
          </Link>
        </p>
        {" "}
      </div>
      {" "}
      <div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: "14px" }}>
        {" "}
        <h2 style={{ margin: "0", fontSize: "20px" }}>
          Qui voit quoi
        </h2>
        {" "}
        <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "16px 18px" }}>
          <strong style={{ color: "#9BD39B" }}>
            Soldat
          </strong>
          <div style={{ color: "#C4C4CC", fontSize: "15px" }}>
            Ma semaine, planning raid et PvP, compos et strats, calendrier, sondages, liens utiles.
          </div>
        </div>
        {" "}
        <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "16px 18px" }}>
          <strong style={{ color: "#C4B5FD" }}>
            Officier d'élite
          </strong>
          <div style={{ color: "#C4C4CC", fontSize: "15px" }}>
            En plus : recrues et Légion, modifier les fiches strat, créer des sondages, statistiques du site.
          </div>
        </div>
        {" "}
        <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "16px 18px" }}>
          <strong style={{ color: "#EE9A78" }}>
            Commandant
          </strong>
          <div style={{ color: "#C4C4CC", fontSize: "15px" }}>
            En plus : gérer les rôles, importer l'ancien planning, sauvegardes et suppression de comptes.
          </div>
        </div>
        {" "}
        <p style={{ margin: "0", fontSize: "14px", color: "#A1A1AA" }}>
          Les rôles viennent directement du Discord : change un rôle là-bas, le site suit.
        </p>
        {" "}
      </div>
      {" "}
    </section>
    </>
  );
}
