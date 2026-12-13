// Généré depuis la maquette (Calendrier.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { css } from '../lib/css.js';

export default function ViewCalendrier({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 8px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-end", justifyContent: "space-between" }}>
      {" "}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {" "}
        <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#4ADE80", fontWeight: "600" }}>
          Espace membres
        </span>
        {" "}
        <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "46px", color: "#F4F4F5" }}>
          Calendrier de la guilde
        </h1>
        {" "}
        <p style={{ margin: "0", color: "#C4C4CC" }}>
          Événements du jeu, maintenances du mercredi, raids, PvP et soirées spéciales au même endroit.
        </p>
        {" "}
      </div>
      {" "}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {" "}
        <button type="button" aria-label="Mois précédent" onClick={v.prev} style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #3C3C45", background: "transparent", color: "#E7E7EA", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        {" "}
        <span style={{ fontFamily: "Chakra Petch, sans-serif", fontSize: "22px", fontWeight: "700", minWidth: "170px", textAlign: "center" }}>
          {v.monthLabel}
        </span>
        {" "}
        <button type="button" aria-label="Mois suivant" onClick={v.next} style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid #3C3C45", background: "transparent", color: "#E7E7EA", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
        {" "}
      </div>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px 0" }}>
      {" "}
      <div role="group" aria-label="Afficher les catégories" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {" "}
        {(v.cats || []).map((c, c_i) => (
          <Fragment key={c_i}>
          <button type="button" onClick={c.toggle} aria-pressed={c.pressed} style={css(c.style)}>
            <span style={css(c.dot)} />
            {c.label}
          </button>
          </Fragment>
        ))}
        {" "}
      </div>
      {" "}
    </section>
    {v.editor}
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 24px 80px" }}>
      {" "}
      <div style={{ overflowX: "auto" }}>
        {" "}
        <div style={{ minWidth: "900px", display: "flex", flexDirection: "column", gap: "6px" }}>
          {" "}
          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "6px", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em", color: "#A1A1AA" }}>
            {" "}
            <span style={{ padding: "0 8px" }}>
              Lundi
            </span>
            <span style={{ padding: "0 8px" }}>
              Mardi
            </span>
            <span style={{ padding: "0 8px" }}>
              Mercredi
            </span>
            <span style={{ padding: "0 8px" }}>
              Jeudi
            </span>
            <span style={{ padding: "0 8px" }}>
              Vendredi
            </span>
            <span style={{ padding: "0 8px" }}>
              Samedi
            </span>
            <span style={{ padding: "0 8px" }}>
              Dimanche
            </span>
            {" "}
          </div>
          {" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "6px" }}>
            {" "}
            {(v.cells || []).map((d, d_i) => (
              <Fragment key={d_i}>
              {" "}
              <div style={css(d.cellStyle)}>
                <span style={css(d.numStyle)}>
                  {d.n}
                </span>
                {d.add ? <button type="button" onClick={d.add} aria-label={"Ajouter un événement le " + d.n} style={{ alignSelf: "flex-end", marginTop: "-22px", width: "24px", height: "24px", padding: 0, borderRadius: "6px", border: "1px solid #3C3C45", background: "transparent", color: "#A1A1AA", fontSize: "16px", lineHeight: 1 }}>+</button> : null}
                {(d.items || []).map((e, e_i) => (
                  <Fragment key={e_i}>
                  <span style={css(e.style)} onClick={e.remove} title={e.remove ? "Cliquer pour supprimer" : undefined}>
                    {e.t}
                  </span>
                  </Fragment>
                ))}
              </div>
              {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
    </>
  );
}
