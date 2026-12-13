// Généré depuis la maquette (Liens.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { css } from '../lib/css.js';
import { DISCORD_INVITE } from '../lib/site.js';

export default function ViewLiens({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 8px", display: "flex", flexDirection: "column", gap: "10px" }}>
      {" "}
      <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#4ADE80", fontWeight: "600" }}>
        Espace membres
      </span>
      {" "}
      <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "46px", color: "#F4F4F5" }}>
        Liens utiles
      </h1>
      {" "}
      <p style={{ margin: "0", color: "#C4C4CC" }}>
        Tout ce qu'il faut pour préparer son perso, au même endroit. Les officiers tiennent la liste à jour.
      </p>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px" }}>
      {" "}
      <div style={{ background: "#17171B", border: "1px solid #3B3157", borderRadius: "16px", padding: "20px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#C4B5FD", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Discord RAW
          </span>
          <span style={{ fontSize: "18px", fontWeight: "700" }}>
            Le QG de la guilde : annonces, rappels raid, sondages
          </span>
          <span style={{ fontSize: "14px", color: "#A1A1AA" }}>
            Salons utiles : #annonces · #raid-planning · #pvp · #builds
          </span>
        </div>
        {" "}
        {DISCORD_INVITE ? (
          <a href={DISCORD_INVITE} target="_blank" rel="noopener" style={{ minHeight: "44px", display: "inline-flex", alignItems: "center", padding: "0 20px", borderRadius: "10px", background: "#A78BFA", color: "#0E0E11", fontWeight: "700", textDecoration: "none" }}>
            Rejoindre le Discord ↗
          </a>
        ) : (
          <span style={{ minHeight: "44px", display: "inline-flex", alignItems: "center", padding: "0 20px", borderRadius: "10px", border: "1px solid #3C3C45", color: "#C4C4CC", fontWeight: "600" }}>
            Invitation Discord : demande-la à un officier
          </span>
        )}
        {" "}
      </div>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px" }}>
      <h2 style={{ margin: "0 0 4px", fontFamily: "Chakra Petch, sans-serif", fontSize: "24px", color: "#F4F4F5" }}>
        Officiel
      </h2>
      <p style={{ margin: "0 0 14px", color: "#A1A1AA", fontSize: "14px" }}>
        Les annonces et notes de mise à jour viennent d'ici.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
        <a href="https://aion2.plaync.com/fr-fr" target="_blank" rel="noopener" style={{ flex: "1 1 260px", minWidth: "0", textDecoration: "none", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", color: "#E7E7EA" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#4ADE80", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Officiel
          </span>
          <span style={{ fontSize: "17px", fontWeight: "700", color: "#F4F4F5" }}>
            {"Site officiel Aion 2 "}
            <span aria-hidden="true" style={{ color: "#A78BFA" }}>
              ↗
            </span>
          </span>
          <span style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Actus, maintenance et événements de la version globale.
          </span>
          <span style={{ fontSize: "13px", color: "#A1A1AA", overflowWrap: "anywhere" }}>
            aion2.plaync.com/fr-fr
          </span>
        </a>
        <a href="https://about.ncsoft.com/en/news" target="_blank" rel="noopener" style={{ flex: "1 1 260px", minWidth: "0", textDecoration: "none", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", color: "#E7E7EA" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#4ADE80", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Officiel
          </span>
          <span style={{ fontSize: "17px", fontWeight: "700", color: "#F4F4F5" }}>
            {"Actus NCSOFT "}
            <span aria-hidden="true" style={{ color: "#A78BFA" }}>
              ↗
            </span>
          </span>
          <span style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Notes de mise à jour détaillées.
          </span>
          <span style={{ fontSize: "13px", color: "#A1A1AA", overflowWrap: "anywhere" }}>
            about.ncsoft.com/en/news
          </span>
        </a>
      </div>
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px" }}>
      <h2 style={{ margin: "0 0 4px", fontFamily: "Chakra Petch, sans-serif", fontSize: "24px", color: "#F4F4F5" }}>
        Guides et builds
      </h2>
      <p style={{ margin: "0 0 14px", color: "#A1A1AA", fontSize: "14px" }}>
        Guides de joueurs : à croiser avec ce qui marche pour nous en jeu.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
        <a href="https://vgtimes.com/guides/173396-builds-pour-les-8-classes-daion-2.html" target="_blank" rel="noopener" style={{ flex: "1 1 260px", minWidth: "0", textDecoration: "none", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", color: "#E7E7EA" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#4ADE80", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Builds
          </span>
          <span style={{ fontSize: "17px", fontWeight: "700", color: "#F4F4F5" }}>
            {"Builds des 8 classes "}
            <span aria-hidden="true" style={{ color: "#A78BFA" }}>
              ↗
            </span>
          </span>
          <span style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Builds PvE et PvP par classe.
          </span>
          <span style={{ fontSize: "13px", color: "#A1A1AA", overflowWrap: "anywhere" }}>
            vgtimes.com/guides/173396-builds-pour-les-8-classes-daion-2.html
          </span>
        </a>
        <a href="https://aion2.wiki.fextralife.com/" target="_blank" rel="noopener" style={{ flex: "1 1 260px", minWidth: "0", textDecoration: "none", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", color: "#E7E7EA" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#4ADE80", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Wiki
          </span>
          <span style={{ fontSize: "17px", fontWeight: "700", color: "#F4F4F5" }}>
            {"Wiki Fextralife "}
            <span aria-hidden="true" style={{ color: "#A78BFA" }}>
              ↗
            </span>
          </span>
          <span style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Wiki communautaire : classes, donjons, objets.
          </span>
          <span style={{ fontSize: "13px", color: "#A1A1AA", overflowWrap: "anywhere" }}>
            aion2.wiki.fextralife.com
          </span>
        </a>
        <a href="https://mobalytics.gg/" target="_blank" rel="noopener" style={{ flex: "1 1 260px", minWidth: "0", textDecoration: "none", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", color: "#E7E7EA" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#4ADE80", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Guides
          </span>
          <span style={{ fontSize: "17px", fontWeight: "700", color: "#F4F4F5" }}>
            {"Mobalytics "}
            <span aria-hidden="true" style={{ color: "#A78BFA" }}>
              ↗
            </span>
          </span>
          <span style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Tier lists et guides de classe.
          </span>
          <span style={{ fontSize: "13px", color: "#A1A1AA", overflowWrap: "anywhere" }}>
            mobalytics.gg
          </span>
        </a>
      </div>
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px" }}>
      <h2 style={{ margin: "0 0 4px", fontFamily: "Chakra Petch, sans-serif", fontSize: "24px", color: "#F4F4F5" }}>
        Stigmas et outils
      </h2>
      <p style={{ margin: "0 0 14px", color: "#A1A1AA", fontSize: "14px" }}>
        Pour optimiser ses Stigmas et vérifier son équipement.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
        <a href="https://metabot.gg/en/aion-2/guides/stigma-guide" target="_blank" rel="noopener" style={{ flex: "1 1 260px", minWidth: "0", textDecoration: "none", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", color: "#E7E7EA" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#4ADE80", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Stigmas
          </span>
          <span style={{ fontSize: "17px", fontWeight: "700", color: "#F4F4F5" }}>
            {"Guide des Stigmas "}
            <span aria-hidden="true" style={{ color: "#A78BFA" }}>
              ↗
            </span>
          </span>
          <span style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Emplacements, éclats et meilleurs Stigmas.
          </span>
          <span style={{ fontSize: "13px", color: "#A1A1AA", overflowWrap: "anywhere" }}>
            metabot.gg/en/aion-2/guides/stigma-guide
          </span>
        </a>
        <a href="https://metabot.gg/en/aion-2" target="_blank" rel="noopener" style={{ flex: "1 1 260px", minWidth: "0", textDecoration: "none", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", color: "#E7E7EA" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#4ADE80", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Outils
          </span>
          <span style={{ fontSize: "17px", fontWeight: "700", color: "#F4F4F5" }}>
            {"Base de données Metabot "}
            <span aria-hidden="true" style={{ color: "#A78BFA" }}>
              ↗
            </span>
          </span>
          <span style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Objets, compétences et outils.
          </span>
          <span style={{ fontSize: "13px", color: "#A1A1AA", overflowWrap: "anywhere" }}>
            metabot.gg/en/aion-2
          </span>
        </a>
        <a href="https://aion2vault.com/" target="_blank" rel="noopener" style={{ flex: "1 1 260px", minWidth: "0", textDecoration: "none", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", color: "#E7E7EA" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#4ADE80", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Outils
          </span>
          <span style={{ fontSize: "17px", fontWeight: "700", color: "#F4F4F5" }}>
            {"Aion2 Vault "}
            <span aria-hidden="true" style={{ color: "#A78BFA" }}>
              ↗
            </span>
          </span>
          <span style={{ fontSize: "14px", color: "#C4C4CC" }}>
            Base de données et calculateurs.
          </span>
          <span style={{ fontSize: "13px", color: "#A1A1AA", overflowWrap: "anywhere" }}>
            aion2vault.com
          </span>
        </a>
      </div>
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px 80px" }}>
      {" "}
      <h2 style={{ margin: "0 0 4px", fontFamily: "Chakra Petch, sans-serif", fontSize: "24px", color: "#F4F4F5" }}>
        Builds de la guilde
      </h2>
      {" "}
      <p style={{ margin: "0 0 14px", color: "#A1A1AA", fontSize: "14px" }}>
        Les builds validés par nos joueurs pour chaque classe. Le référent répond aux questions sur Discord.
      </p>
      {" "}
      <div style={{ overflowX: "auto", border: "1px solid #2A2A31", borderRadius: "14px" }}>
        {" "}
        <table className="t" style={{ width: "100%", minWidth: "640px", background: "#17171B", fontSize: "15px" }}>
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Classe
              </th>
              <th scope="col" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Rôle
              </th>
              <th scope="col" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Builds
              </th>
              <th scope="col" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Stigmas
              </th>
              <th scope="col" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Référent
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                Templar
              </th>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#7FB2E5" }}>
                  Tank
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://vgtimes.com/guides/173396-builds-pour-les-8-classes-daion-2.html" target="_blank" rel="noopener">
                  Builds PvE et PvP ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://metabot.gg/en/aion-2/guides/stigma-guide" target="_blank" rel="noopener">
                  Stigmas ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                Ranga
              </td>
            </tr>
            <tr>
              <th scope="row" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                Chanter
              </th>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#9BD39B" }}>
                  Support
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-aede-aion-2/" target="_blank" rel="noopener">
                  Builds PvE et PvP ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-aede-aion-2/#les-stigmas" target="_blank" rel="noopener">
                  Stigmas ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                Doudou
              </td>
            </tr>
            <tr>
              <th scope="row" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                Cleric
              </th>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#9BD39B" }}>
                  Support
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-cleric-aion-2/" target="_blank" rel="noopener">
                  Builds PvE et PvP ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-cleric-aion-2/#les-stigmas" target="_blank" rel="noopener">
                  Stigmas ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                Teddy
              </td>
            </tr>
            <tr>
              <th scope="row" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                Gladiator
              </th>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#EE9A78" }}>
                  DPS
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://vgtimes.com/guides/173396-builds-pour-les-8-classes-daion-2.html" target="_blank" rel="noopener">
                  Builds PvE et PvP ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://metabot.gg/en/aion-2/guides/stigma-guide" target="_blank" rel="noopener">
                  Stigmas ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                —
              </td>
            </tr>
            <tr>
              <th scope="row" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                Assassin
              </th>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#EE9A78" }}>
                  DPS
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-assassin-aion-2/" target="_blank" rel="noopener">
                  Builds PvE et PvP ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-assassin-aion-2/#les-stigmas" target="_blank" rel="noopener">
                  Stigmas ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                Maji
              </td>
            </tr>
            <tr>
              <th scope="row" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                Ranger
              </th>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#EE9A78" }}>
                  DPS
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-ranger-aion-2/" target="_blank" rel="noopener">
                  Builds PvE et PvP ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-ranger-aion-2/#les-stigmas" target="_blank" rel="noopener">
                  Stigmas ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                Zahns
              </td>
            </tr>
            <tr>
              <th scope="row" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                Sorcerer
              </th>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#EE9A78" }}>
                  DPS
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://vgtimes.com/guides/173396-builds-pour-les-8-classes-daion-2.html" target="_blank" rel="noopener">
                  Builds PvE et PvP ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://metabot.gg/en/aion-2/guides/stigma-guide" target="_blank" rel="noopener">
                  Stigmas ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                Hervann
              </td>
            </tr>
            <tr>
              <th scope="row" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                Spiritmaster
              </th>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#EE9A78" }}>
                  DPS
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-spirit-master-aion-2/" target="_blank" rel="noopener">
                  Builds PvE et PvP ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://guidemmo.com/guide-spirit-master-aion-2/#les-stigmas" target="_blank" rel="noopener">
                  Stigmas ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                Tonton
              </td>
            </tr>
            <tr>
              <th scope="row" style={{ textAlign: "left", padding: "12px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                Brawler
              </th>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", color: "#EE9A78" }}>
                  DPS
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://vgtimes.com/guides/173396-builds-pour-les-8-classes-daion-2.html" target="_blank" rel="noopener">
                  Builds PvE et PvP ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31" }}>
                <a href="https://metabot.gg/en/aion-2/guides/stigma-guide" target="_blank" rel="noopener">
                  Stigmas ↗
                </a>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #2A2A31", color: "#C4C4CC" }}>
                —
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {" "}
    </section>
    </>
  );
}
