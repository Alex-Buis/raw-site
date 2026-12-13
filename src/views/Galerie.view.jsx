// Généré depuis la maquette (Galerie.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { css } from '../lib/css.js';

export default function ViewGalerie({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 24px", display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "flex-end", justifyContent: "space-between" }}>
      {" "}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px", flex: "1 1 480px" }}>
        {" "}
        <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "52px", color: "#F4F4F5" }}>
          Galerie
        </h1>
        {" "}
        <p style={{ margin: "0", color: "#C4C4CC", fontSize: "18px", maxWidth: "600px" }}>
          Nos soirées raid, nos pires wipes et quelques photos de famille.
        </p>
        {" "}
      </div>
      {" "}
      <button type="button" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 18px", borderRadius: "10px", border: "1px solid #3C3C45", color: "#E7E7EA", textDecoration: "none", fontWeight: "600" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
        </svg>
        Ajouter une photo (membres)
      </button>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "12px 24px 0" }}>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {" "}
        <span style={{ padding: "8px 16px", borderRadius: "999px", background: "#A78BFA", color: "#0E0E11", fontSize: "14px", fontWeight: "600" }}>
          Tout
        </span>
        {" "}
        <span style={{ padding: "8px 16px", borderRadius: "999px", border: "1px solid #3C3C45", fontSize: "14px", fontWeight: "600" }}>
          Raids
        </span>
        {" "}
        <span style={{ padding: "8px 16px", borderRadius: "999px", border: "1px solid #3C3C45", fontSize: "14px", fontWeight: "600" }}>
          Vie de guilde
        </span>
        {" "}
        <span style={{ padding: "8px 16px", borderRadius: "999px", border: "1px solid #3C3C45", fontSize: "14px", fontWeight: "600" }}>
          PvP
        </span>
        {" "}
      </div>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 80px" }}>
      {" "}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gridAutoRows: "240px", gridAutoFlow: "dense", gap: "18px 16px" }}>
        {" "}
        <figure style={{ margin: "0", gridColumn: "span 2", gridRow: "span 2", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div data-picture-slot="" role="img" aria-label="Capture : Soirée raid du jeudi" style={{ width: "100%", flex: "1 1 auto", minHeight: "0", borderRadius: "12px", background: "#222228", color: "#A1A1AA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            Soirée raid du jeudi
          </div>
          <figcaption style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Soirée raid du jeudi
          </figcaption>
        </figure>
        {" "}
        <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div data-picture-slot="" role="img" aria-label="Capture : Photo de groupe" style={{ width: "100%", flex: "1 1 auto", minHeight: "0", borderRadius: "12px", background: "#222228", color: "#A1A1AA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            Photo de groupe
          </div>
          <figcaption style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Photo de groupe
          </figcaption>
        </figure>
        {" "}
        <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div data-picture-slot="" role="img" aria-label="Capture : Concours de tenues" style={{ width: "100%", flex: "1 1 auto", minHeight: "0", borderRadius: "12px", background: "#222228", color: "#A1A1AA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            Concours de tenues
          </div>
          <figcaption style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Concours de tenues
          </figcaption>
        </figure>
        {" "}
        <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div data-picture-slot="" role="img" aria-label="Capture : Coucher de soleil en zone d'altitude" style={{ width: "100%", flex: "1 1 auto", minHeight: "0", borderRadius: "12px", background: "#222228", color: "#A1A1AA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            Coucher de soleil en zone d'altitude
          </div>
          <figcaption style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Coucher de soleil en zone d'altitude
          </figcaption>
        </figure>
        {" "}
        <figure style={{ margin: "0", gridColumn: "span 2", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div data-picture-slot="" role="img" aria-label="Capture : Wipe mémorable" style={{ width: "100%", flex: "1 1 auto", minHeight: "0", borderRadius: "12px", background: "#222228", color: "#A1A1AA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            Wipe mémorable
          </div>
          <figcaption style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Wipe mémorable
          </figcaption>
        </figure>
        {" "}
        <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div data-picture-slot="" role="img" aria-label="Capture : Sortie PvP du samedi" style={{ width: "100%", flex: "1 1 auto", minHeight: "0", borderRadius: "12px", background: "#222228", color: "#A1A1AA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            Sortie PvP du samedi
          </div>
          <figcaption style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Sortie PvP du samedi
          </figcaption>
        </figure>
        {" "}
        <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div data-picture-slot="" role="img" aria-label="Capture : Base de la guilde" style={{ width: "100%", flex: "1 1 auto", minHeight: "0", borderRadius: "12px", background: "#222228", color: "#A1A1AA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            Base de la guilde
          </div>
          <figcaption style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Base de la guilde
          </figcaption>
        </figure>
        {" "}
        <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div data-picture-slot="" role="img" aria-label="Capture : Nouvelles recrues" style={{ width: "100%", flex: "1 1 auto", minHeight: "0", borderRadius: "12px", background: "#222228", color: "#A1A1AA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            Nouvelles recrues
          </div>
          <figcaption style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Nouvelles recrues
          </figcaption>
        </figure>
        {" "}
        <figure style={{ margin: "0", gridColumn: "span 2", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div data-picture-slot="" role="img" aria-label="Capture : Montures de la guilde" style={{ width: "100%", flex: "1 1 auto", minHeight: "0", borderRadius: "12px", background: "#222228", color: "#A1A1AA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            Montures de la guilde
          </div>
          <figcaption style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Montures de la guilde
          </figcaption>
        </figure>
        {" "}
      </div>
      {" "}
    </section>
    </>
  );
}
