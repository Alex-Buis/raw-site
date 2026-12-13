// Généré depuis la maquette (CGU.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { css } from '../lib/css.js';

export default function ViewCGU({ v }) {
  return (
    <>
    <section style={{ maxWidth: "860px", margin: "0 auto", padding: "48px 24px 80px", display: "flex", flexDirection: "column", gap: "16px" }}>
      {" "}
      <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#4ADE80", fontWeight: "600" }}>
        Règles du site
      </span>
      {" "}
      <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "42px", color: "#F4F4F5" }}>
        Conditions d'utilisation
      </h1>
      {" "}
      <p style={{ margin: "0 0 8px", color: "#C4C4CC", fontSize: "17px" }}>
        Le site de RAW est un outil gratuit pour organiser la guilde. En l'utilisant, tu acceptes ces quelques règles.
      </p>
      {" "}
      <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <h2 style={{ margin: "0", fontSize: "19px", color: "#F4F4F5" }}>
          1. Le site
        </h2>
        <p style={{ margin: "0", color: "#C4C4CC" }}>
          Site de la guilde RAW (Aion 2, serveur Odar), tenu bénévolement par ses officiers. Il n'est ni affilié à NCSOFT ni approuvé par NCSOFT. Aion 2 et ses contenus appartiennent à leurs propriétaires.
        </p>
      </div>
      {" "}
      <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <h2 style={{ margin: "0", fontSize: "19px", color: "#F4F4F5" }}>
          2. Accès à l'espace membres
        </h2>
        <ul style={{ margin: "0", paddingLeft: "20px", color: "#C4C4CC", display: "flex", flexDirection: "column", gap: "4px" }}>
          <li>
            Réservé aux membres de la guilde, sur invitation des officiers.
          </li>
          <li>
            Un compte par joueur. Ne partage pas ton accès.
          </li>
          <li>
            Les officiers peuvent retirer un accès en cas de départ de la guilde ou d'abus.
          </li>
        </ul>
      </div>
      {" "}
      <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <h2 style={{ margin: "0", fontSize: "19px", color: "#F4F4F5" }}>
          3. Bon comportement
        </h2>
        <ul style={{ margin: "0", paddingLeft: "20px", color: "#C4C4CC", display: "flex", flexDirection: "column", gap: "4px" }}>
          <li>
            Respect de tous : pas d'insulte, de harcèlement ni de contenu choquant.
          </li>
          <li>
            Pas de publicité, de vente d'objets ou de services (RMT).
          </li>
          <li>
            Pas de données personnelles d'autres joueurs sans leur accord.
          </li>
        </ul>
      </div>
      {" "}
      <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <h2 style={{ margin: "0", fontSize: "19px", color: "#F4F4F5" }}>
          4. Ce que tu publies
        </h2>
        <p style={{ margin: "0", color: "#C4C4CC" }}>
          Tu restes l'auteur de tes messages et captures. Tu autorises la guilde à les afficher sur le site. Tu peux les retirer à tout moment, et les officiers peuvent supprimer un contenu qui ne respecte pas ces règles.
        </p>
      </div>
      {" "}
      <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <h2 style={{ margin: "0", fontSize: "19px", color: "#F4F4F5" }}>
          5. Responsabilité
        </h2>
        <p style={{ margin: "0", color: "#C4C4CC" }}>
          Les fiches strat et les guides sont des conseils de joueurs, sans garantie. Le site peut être indisponible ou modifié à tout moment. Les liens vers d'autres sites sont fournis pour aider, sans contrôle de leur contenu.
        </p>
      </div>
      {" "}
      <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <h2 style={{ margin: "0", fontSize: "19px", color: "#F4F4F5" }}>
          6. Données personnelles
        </h2>
        <p style={{ margin: "0", color: "#C4C4CC" }}>
          {"Voir la page "}
          <Link to="/confidentialite">
            Confidentialité
          </Link>
          .
        </p>
      </div>
      {" "}
      <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <h2 style={{ margin: "0", fontSize: "19px", color: "#F4F4F5" }}>
          7. Changements
        </h2>
        <p style={{ margin: "0", color: "#C4C4CC" }}>
          Ces règles peuvent évoluer. Les membres sont prévenus sur Discord. Dernière mise à jour : [date de mise en ligne].
        </p>
      </div>
      {" "}
    </section>
    </>
  );
}
