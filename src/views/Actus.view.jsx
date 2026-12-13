// Généré depuis la maquette (Actus.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { css } from '../lib/css.js';

export default function ViewActus({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
      {" "}
      <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "52px", color: "#F4F4F5" }}>
        {"Actus & comptes rendus"}
      </h1>
      {" "}
      <p style={{ margin: "0", color: "#C4C4CC", fontSize: "18px", maxWidth: "640px" }}>
        Ce qui se passe dans la guilde, plus les actus officielles du jeu, récupérées automatiquement comme sur le Discord.
      </p>
      {" "}
    </section>
    {v.featured ? (
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px" }}>
      <article style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "18px", overflow: "hidden", display: "flex", flexWrap: "wrap" }}>
        {v.featured.image ? (
        <img src={v.featured.image} alt={v.featured.imageAlt || ""} loading="lazy" style={{ flex: "1 1 460px", minHeight: "340px", maxWidth: "100%", objectFit: "cover", background: "#222228" }} />
        ) : null}
        <div style={{ flex: "1 1 420px", padding: "36px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <span style={{ fontSize: "13px", color: "#A78BFA", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {"À la une · " + v.featured.cat + " · " + v.featured.when}
          </span>
          <h2 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "32px", lineHeight: "1.15", color: "#F4F4F5" }}>
            {v.featured.title}
          </h2>
          <p style={{ margin: "0", color: "#C4C4CC", whiteSpace: "pre-line" }}>
            {v.featured.text}
          </p>
          <span style={{ color: "#A1A1AA", fontSize: "14px" }}>
            {"Par " + v.featured.author}
          </span>
        </div>
      </article>
    </section>
    ) : null}
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 80px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {" "}
      {v.editor}
      <div role="group" aria-label="Filtrer par catégorie" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {" "}
        {(v.cats || []).map((c, c_i) => (
          <Fragment key={c_i}>
          {" "}
          <button type="button" onClick={c.pick} aria-pressed={c.pressed} style={css(c.style)}>
            {c.label}
          </button>
          {" "}
          </Fragment>
        ))}
        {" "}
      </div>
      {" "}
      {v.gameTab ? (
        <>
        {" "}
        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "16px 18px", borderRadius: "12px", background: "#1F2E40", color: "#D7E6F5", fontSize: "15px" }}>
          {" "}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7FB2E5" strokeWidth="2" aria-hidden="true" style={{ flex: "0 0 20px", marginTop: "2px" }}>
            <path d="M23 4v6h-6M1 20v-6h6" />
            <path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15" />
          </svg>
          {" "}
          <span>
            Ces actus arrivent toutes seules : le site relit le salon d'annonces du Discord (celui qui suit les news officielles) et les affiche ici avec un lien vers l'article d'origine.
          </span>
          {" "}
        </div>
        {" "}
        </>
      ) : null}
      {" "}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "18px" }}>
        {" "}
        {(v.posts || []).map((p, p_i) => (
          <Fragment key={p_i}>
          {" "}
          <article style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "22px", display: "flex", gap: "18px" }}>
            {" "}
            <div style={{ flex: "0 0 64px", height: "72px", borderRadius: "10px", background: "#0E0E11", border: "1px solid #2A2A31", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "24px", fontWeight: "700", lineHeight: "1" }}>
                {p.day}
              </span>
              <span style={{ fontSize: "12px", color: "#A1A1AA", textTransform: "uppercase" }}>
                {p.month}
              </span>
            </div>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
              {" "}
              <span style={{ fontSize: "13px", color: "#A78BFA", fontWeight: "600" }}>
                {p.cat}
              </span>
              {" "}
              <h3 style={{ margin: "0", fontSize: "18px", lineHeight: "1.3" }}>
                {p.title}
              </h3>
              {" "}
              <p style={{ margin: "0", color: "#C4C4CC", fontSize: "15px", whiteSpace: "pre-line" }}>
                {p.text}
              </p>
              {" "}
              <span style={{ color: "#A1A1AA", fontSize: "13px", display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
                {p.author}
                {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">Lire l'article</a> : null}
                {p.remove ? <button type="button" onClick={p.remove} style={{ background: "none", border: "none", padding: 0, color: "#EE9A78", fontSize: "13px", textDecoration: "underline" }}>Supprimer</button> : null}
              </span>
              {" "}
            </div>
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
