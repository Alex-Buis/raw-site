// Généré depuis la maquette (Membres.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { css } from '../lib/css.js';
import { ClassAvatar } from '../lib/classAvatars.jsx';

export default function ViewMembres({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "56px 24px 8px", display: "flex", flexDirection: "column", gap: "12px" }}>
      {" "}
      <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "52px", color: "#F4F4F5" }}>
        Les membres
      </h1>
      {" "}
      <p style={{ margin: "0", color: "#C4C4CC", fontSize: "18px", maxWidth: "640px" }}>
        Les joueurs derrière les personnages. Filtre par rôle ou par rang, ou cherche un nom.
      </p>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px 0" }}>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {" "}
        <span style={{ padding: "8px 14px", borderRadius: "10px", background: "#17171B", border: "1px solid #2A2A31", fontSize: "14px" }}>
          <span style={{ color: "#A1A1AA" }}>
            Légion
          </span>
          {" "}
          <strong>
            RAW
          </strong>
        </span>
        {" "}
        <span style={{ padding: "8px 14px", borderRadius: "10px", background: "#17171B", border: "1px solid #2A2A31", fontSize: "14px" }}>
          <span style={{ color: "#A1A1AA" }}>
            Faction
          </span>
          {" "}
          <strong style={{ color: "#C4B5FD" }}>
            Asmodiens
          </strong>
        </span>
        {" "}
        <span style={{ padding: "8px 14px", borderRadius: "10px", background: "#17171B", border: "1px solid #2A2A31", fontSize: "14px" }}>
          <span style={{ color: "#A1A1AA" }}>
            Serveur
          </span>
          {" "}
          <strong style={{ color: "#C4B5FD" }}>
            Odar
          </strong>
        </span>
        {" "}
        <span style={{ padding: "8px 14px", borderRadius: "10px", background: "#17171B", border: "1px solid #2A2A31", fontSize: "14px" }}>
          <span style={{ color: "#A1A1AA" }}>
            Effectif
          </span>
          {" "}
          <strong>
            {v.count}
          </strong>
        </span>
        {" "}
      </div>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 24px", display: "flex", flexWrap: "wrap", gap: "16px 28px", alignItems: "flex-end" }}>
      {" "}
      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#C4C4CC", flex: "1 1 240px" }}>
        {"Rechercher "}
        <input type="search" onInput={v.search} placeholder="Nom ou classe" style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 14px", borderRadius: "10px", border: "1px solid #3C3C45", background: "#17171B", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }} />
      </label>
      {" "}
      <div role="group" aria-label="Filtrer par rôle" style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
        <span style={{ fontSize: "13px", color: "#A1A1AA", marginRight: "4px" }}>
          Rôle
        </span>
        {" "}
        {(v.roles || []).map((r, r_i) => (
          <Fragment key={r_i}>
          <button type="button" onClick={r.pick} aria-pressed={r.pressed} style={css(r.style)}>
            {r.label}
          </button>
          </Fragment>
        ))}
      </div>
      {" "}
      <div role="group" aria-label="Filtrer par rang" style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
        <span style={{ fontSize: "13px", color: "#A1A1AA", marginRight: "4px" }}>
          Rang
        </span>
        {" "}
        {(v.ranks || []).map((r, r_i) => (
          <Fragment key={r_i}>
          <button type="button" onClick={r.pick} aria-pressed={r.pressed} style={css(r.style)}>
            {r.label}
          </button>
          </Fragment>
        ))}
      </div>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "8px 24px 80px", display: "flex", flexDirection: "column", gap: "14px" }}>
      {" "}
      <span style={{ color: "#A1A1AA", fontSize: "14px" }}>
        {v.shown}{" membres affichés"}
      </span>
      {" "}
      {v.empty ? (
        <>
        <p style={{ margin: "0", padding: "32px", textAlign: "center", border: "1px dashed #3C3C45", borderRadius: "14px", color: "#C4C4CC" }}>
          Aucun membre ne correspond à ces filtres.
        </p>
        </>
      ) : null}
      {" "}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
        {" "}
        {(v.members || []).map((m, m_i) => (
          <Fragment key={m_i}>
          {" "}
          <article style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "16px", padding: "22px", display: "flex", flexDirection: "column", gap: "14px" }}>
            {" "}
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              {" "}
              <ClassAvatar cls={m.cls} name={m.name} />
              {" "}
              <div style={{ display: "flex", flexDirection: "column", minWidth: "0" }}>
                <h2 style={{ margin: "0", fontSize: "19px" }}>
                  {m.name}
                </h2>
                <span style={{ color: "#A1A1AA", fontSize: "14px" }}>
                  {m.cls}
                </span>
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              <span style={css(m.roleStyle)}>
                {m.role}
              </span>
              <span style={css(m.rankStyle)}>
                {m.rank}
              </span>
            </div>
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" }}>
              {" "}
              <div style={{ background: "#0E0E11", borderRadius: "10px", padding: "10px 12px" }}>
                <div style={{ fontSize: "12px", color: "#A1A1AA" }}>
                  Niveau d'objet
                </div>
                <div style={{ fontSize: "18px", fontWeight: "700", color: "#C4B5FD" }}>
                  {m.ilvl}
                </div>
              </div>
              {" "}
              <div style={{ background: "#0E0E11", borderRadius: "10px", padding: "10px 12px" }}>
                <div style={{ fontSize: "12px", color: "#A1A1AA" }}>
                  CP
                </div>
                <div style={{ fontSize: "18px", fontWeight: "700" }}>
                  {m.cp}
                </div>
              </div>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", color: "#C4C4CC", fontSize: "15px" }}>
              {m.bio}
            </p>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {" "}
              {m.build ? (<a href={m.build} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", color: "#E7E7EA", textDecoration: "none", fontSize: "13px", fontWeight: "600" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" aria-hidden="true">
                  <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z" />
                </svg>
                Build</a>) : (<Link to="/liens" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", color: "#E7E7EA", textDecoration: "none", fontSize: "13px", fontWeight: "600" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" aria-hidden="true">
                  <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z" />
                </svg>
                Build</Link>)}
              {" "}
              {m.stigma ? (<a href={m.stigma} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", color: "#E7E7EA", textDecoration: "none", fontSize: "13px", fontWeight: "600" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2" aria-hidden="true">
                  <path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z" />
                </svg>
                Stigmas</a>) : (<Link to="/liens" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", color: "#E7E7EA", textDecoration: "none", fontSize: "13px", fontWeight: "600" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2" aria-hidden="true">
                  <path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z" />
                </svg>
                Stigmas</Link>)}
              {" "}
              <a href={"https://shugo.gg/fr/character/global/eu-odar/" + encodeURIComponent(m.game || m.name)} target="_blank" rel="noopener" title={"Fiche de " + (m.game || m.name) + " sur shugo.gg (CP et équipement à jour)"} style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "40px", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", color: "#E7E7EA", textDecoration: "none", fontSize: "13px", fontWeight: "600" }}>
                Fiche en jeu ↗
              </a>
            </div>
            {" "}
            <span style={{ marginTop: "auto", color: "#A1A1AA", fontSize: "13px" }}>
              {"Dans la guilde depuis "}{m.since}
            </span>
            {" "}
          </article>
          {" "}
          </Fragment>
        ))}
        {" "}
      </div>
      {" "}
    </section>
    </>
  );
}
