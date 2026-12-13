// Généré depuis la maquette (404.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { css } from '../lib/css.js';

export default function ViewP404({ v }) {
  return (
    <>
    <section style={{ maxWidth: "900px", margin: "0 auto", padding: "80px 24px 100px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "18px" }}>
      {" "}
      <svg className="nf-seal" width="220" height="220" viewBox="0 0 200 200" aria-hidden="true">
        <g fill="none" stroke="#A78BFA" strokeWidth="1.4">
          <circle cx="100" cy="100" r="94" />
          <circle cx="100" cy="100" r="76" strokeDasharray="4 6" />
          <polygon points="100,24 165.8,62 165.8,138 100,176 34.2,138 34.2,62" />
          <circle cx="100" cy="100" r="40" stroke="#4ADE80" />
        </g>
        <text x="100" y="112" textAnchor="middle" fontFamily="Chakra Petch, sans-serif" fontSize="34" fontWeight="700" fill="#F4F4F5">
          404
        </text>
      </svg>
      {" "}
      <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "40px", color: "#F4F4F5" }}>
        Ce passage mène dans les Abysses
      </h1>
      {" "}
      <p style={{ margin: "0", color: "#C4C4CC", fontSize: "17px", maxWidth: "560px" }}>
        La page que tu cherches n'existe pas ou a été déplacée. Pas de panique, même les meilleurs se perdent dans le Sanctuaire.
      </p>
      {" "}
      <Link to="/" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 28px", borderRadius: "12px", background: "#A78BFA", color: "#0E0E11", textDecoration: "none", fontWeight: "700" }}>
        Retour à l'accueil
      </Link>
      {" "}
      <span style={{ fontSize: "14px", color: "#A1A1AA" }}>
        {"Ou va voir le "}
        <Link to="/planning">
          planning
        </Link>
        {", les "}
        <Link to="/compos">
          compos et strats
        </Link>
        {" ou le "}
        <Link to="/recrutement">
          recrutement
        </Link>
        .
      </span>
      {" "}
    </section>
    </>
  );
}
