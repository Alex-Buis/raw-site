// Généré depuis la maquette (Officiers.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { css } from '../lib/css.js';

export default function ViewOfficiers({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 8px", display: "flex", flexDirection: "column", gap: "10px" }}>
      {" "}
      <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#4ADE80", fontWeight: "600" }}>
        Réservé aux officiers
      </span>
      {" "}
      <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "46px", color: "#F4F4F5" }}>
        {"Recrues & suivi de la Légion"}
      </h1>
      <span style={{ alignSelf: "flex-start", fontSize: "12px", fontWeight: "700", padding: "3px 10px", borderRadius: "999px", background: "#261F3D", color: "#C4B5FD" }}>
        Visible par les officiers uniquement
      </span>
      {" "}
      <p style={{ margin: "0", color: "#C4C4CC" }}>
        Les candidatures envoyées depuis la page Recrutement arrivent ici. En dessous, l'état de la Légion classe par classe.
      </p>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
      {" "}
      <h2 style={{ margin: "0", fontSize: "22px" }}>
        Suivi des recrues
      </h2>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        {" "}
        <div style={{ flex: "1 1 160px", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "16px" }}>
          <div style={{ fontSize: "13px", color: "#A1A1AA" }}>
            À contacter
          </div>
          <div style={{ fontSize: "26px", fontWeight: "700", color: "#EE9A78" }}>
            {v.nContact}
          </div>
        </div>
        <div style={{ flex: "1 1 160px", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "16px" }}>
          <div style={{ fontSize: "13px", color: "#A1A1AA" }}>
            En essai
          </div>
          <div style={{ fontSize: "26px", fontWeight: "700", color: "#C4B5FD" }}>
            {v.nTrial}
          </div>
        </div>
        <div style={{ flex: "1 1 160px", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "16px" }}>
          <div style={{ fontSize: "13px", color: "#A1A1AA" }}>
            Acceptées
          </div>
          <div style={{ fontSize: "26px", fontWeight: "700", color: "#4ADE80" }}>
            {v.nOk}
          </div>
        </div>
        {" "}
      </div>
      {" "}
      <div style={{ position: "relative", overflowX: "auto", border: "1px solid #2A2A31", borderRadius: "14px" }}>
        {" "}
        <table className="t" style={{ width: "100%", minWidth: "880px", background: "#17171B", fontSize: "15px" }}>
          <thead>
            <tr>
              <th scope="col" style={{ width: "22%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Candidat
              </th>
              <th scope="col" style={{ width: "14%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Classe
              </th>
              <th scope="col" style={{ width: "12%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Niv. d'objet
              </th>
              <th scope="col" style={{ width: "15%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Mode
              </th>
              <th scope="col" style={{ width: "11%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Reçue le
              </th>
              <th scope="col" style={{ width: "14%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Statut
              </th>
              <th scope="col" style={{ width: "12%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Fin d'essai
              </th>
            </tr>
          </thead>
          <tbody>
            {(v.recs || []).map((r, r_i) => (
              <Fragment key={r_i}>
              <tr>
                <th scope="row" style={{ textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontWeight: "600" }}>
                      {r.name}
                    </span>
                    <span style={{ fontSize: "13px", fontWeight: "400", color: "#A1A1AA" }}>
                      {"Discord : "}{r.discord}
                    </span>
                    <span style={{ fontSize: "13px", color: "#C4C4CC", maxWidth: "340px", whiteSpace: "pre-line" }}>
                      {r.msg}
                    </span>
                    <span>
                      <button type="button" onClick={r.remove} style={{ background: "none", border: "none", padding: 0, color: "#EE9A78", fontSize: "12px", textDecoration: "underline" }}>Effacer la candidature</button>
                    </span>
                  </div>
                </th>
                <td style={{ padding: "12px 14px", borderBottom: "1px solid #2A2A31" }}>
                  {r.cls}
                </td>
                <td style={{ padding: "12px 14px", borderBottom: "1px solid #2A2A31" }}>
                  {r.ilvl}
                </td>
                <td style={{ padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC", fontSize: "14px" }}>
                  {r.mode}
                </td>
                <td style={{ padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                  {r.date}
                </td>
                <td style={{ padding: "12px 14px", borderBottom: "1px solid #2A2A31" }}>
                  <select value={r.status} onChange={r.change} aria-label={r.aria} style={css(r.selStyle)}>
                    {(r.opts || []).map((o, o_i) => (
                      <Fragment key={o_i}>
                      <option value={o.v}>
                        {o.l}
                      </option>
                      </Fragment>
                    ))}
                  </select>
                </td>
                <td style={{ padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                  {r.trial}
                </td>
              </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      {" "}
      <span style={{ color: "#A1A1AA", fontSize: "14px" }}>
        Passer une recrue en essai lance son mois d'essai. Une fois acceptée, donne-lui le rôle AION sur Discord : elle pourra se connecter et apparaîtra sur la page Membres.
      </span>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 80px", display: "flex", flexDirection: "column", gap: "14px" }}>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
        {" "}
        <h2 style={{ margin: "0", fontSize: "22px" }}>
          Suivi de la Légion par classe
        </h2>
        {" "}
        <span style={{ color: "#A1A1AA", fontSize: "14px" }}>
          Effectif = persos de la Légion dans cette classe (rerolls compris). Change l'objectif dans le tableau : l'accueil et la page Recrutement suivent.
        </span>
        {" "}
      </div>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", padding: "14px 18px", borderRadius: "12px", background: "#2E1F1A", border: "1px solid #7A4A36", color: "#F4D3C6" }}>
        {" "}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EE9A78" strokeWidth="2" aria-hidden="true">
          <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
        </svg>
        {" "}
        <span style={{ flex: "1 1 300px" }}>
          <strong>
            Priorité de recrutement :
          </strong>
          {" " + v.priority}
        </span>
        {" "}
        <Link to="/recrutement" style={{ color: "#F4D3C6", fontWeight: "600" }}>
          Voir la page Recrutement →
        </Link>
        {" "}
      </div>
      {" "}
      <div style={{ position: "relative", overflowX: "auto", border: "1px solid #2A2A31", borderRadius: "14px" }}>
        {" "}
        <table className="t" style={{ width: "100%", minWidth: "720px", background: "#17171B", fontSize: "15px" }}>
          <thead>
            <tr>
              <th scope="col" style={{ width: "20%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Classe
              </th>
              <th scope="col" style={{ width: "14%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Rôle
              </th>
              <th scope="col" style={{ width: "46%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Actifs / objectif
              </th>
              <th scope="col" style={{ width: "20%", textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                État
              </th>
            </tr>
          </thead>
          <tbody>
            {v.classes.map((c) => (
            <tr key={c.name}>
              <th scope="row" style={{ textAlign: "left", padding: "12px 14px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                {c.name}
                {c.isNew ? <span style={{ marginLeft: "8px", fontSize: "11px", fontWeight: "700", padding: "2px 7px", borderRadius: "999px", background: "#261F3D", color: "#C4B5FD" }}>Nouveau</span> : null}
              </th>
              <td style={{ padding: "12px 14px", borderBottom: "1px solid #2A2A31", color: c.color }}>
                {c.role}
              </td>
              <td style={{ padding: "12px 14px", borderBottom: "1px solid #2A2A31" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div aria-hidden="true" style={{ flex: "1 1 auto", height: "10px", borderRadius: "999px", background: "#222228", overflow: "hidden" }}>
                    <div style={{ width: c.pct + "%", height: "100%", borderRadius: "999px", background: c.open ? "#A78BFA" : "#4ADE80" }} />
                  </div>
                  <span style={{ fontWeight: "700", minWidth: "44px", textAlign: "right" }}>
                    {c.count + " / "}
                  </span>
                  <input type="number" min="0" max="20" value={c.target} onChange={c.setTarget} aria-label={"Objectif " + c.name} style={{ width: "56px", minHeight: "36px", boxSizing: "border-box", padding: "0 6px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "14px" }} />
                </div>
              </td>
              <td style={{ padding: "12px 14px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ color: c.open ? "#A78BFA" : "#4ADE80", fontWeight: "700" }}>
                  {c.open ? "Manque " + c.open : "Complet"}
                </span>
              </td>
            </tr>
            ))}
          </tbody>
        </table>
      </div>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "8px 24px 64px" }}>
      <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "16px", padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", alignItems: "baseline" }}>
          <h2 style={{ margin: "0", fontSize: "20px" }}>
            Statistiques
          </h2>
          <span style={{ fontSize: "13px", color: "#A1A1AA" }}>
            {v.statsNote}
          </span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {v.stats.map((st) => (
          <div key={st.label} style={{ flex: "1 1 200px", background: "#0E0E11", borderRadius: "12px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontFamily: "Chakra Petch, sans-serif", fontSize: "28px", fontWeight: "700", color: "#C4B5FD" }}>
              {st.value}
            </span>
            <span style={{ fontWeight: "600" }}>
              {st.label}
            </span>
            {st.extra}
          </div>
          ))}
        </div>
      </div>
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 80px", display: "flex", flexWrap: "wrap", gap: "16px" }}>
      {v.tools}
    </section>
    </>
  );
}
