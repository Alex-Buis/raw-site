// Généré depuis la maquette (Sondages.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { css } from '../lib/css.js';

export default function ViewSondages({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 8px", display: "flex", flexDirection: "column", gap: "10px" }}>
      {" "}
      <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#4ADE80", fontWeight: "600" }}>
        Espace membres
      </span>
      {" "}
      <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "46px", color: "#F4F4F5" }}>
        Sondages
      </h1>
      {" "}
      <p style={{ margin: "0", color: "#C4C4CC" }}>
        Un vote rapide pour décider ensemble. Le résultat part tout seul sur Discord à la clôture.
      </p>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 24px", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>
      {" "}
{v.hasPoll ? (
      <div style={{ flex: "2 1 480px", minWidth: "0", background: "#17171B", border: "1px solid #3B3157", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", alignItems: "center" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", padding: "3px 10px", borderRadius: "999px", background: "#1A3324", color: "#4ADE80" }}>
            {v.statusLine}
          </span>
          <span style={{ fontSize: "13px", color: "#A1A1AA" }}>
            {"Proposé par " + v.by}
          </span>
        </div>
        {" "}
        <h2 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "28px", color: "#F4F4F5" }}>
          {v.question}
        </h2>
        {" "}
        {v.notVoted ? (
          <>
          <span style={{ color: "#C4C4CC", fontSize: "15px" }}>
            Clique sur un soir pour voter. Tu pourras changer d'avis jusqu'à la clôture.
          </span>
          </>
        ) : null}
        {" "}
        {v.voted ? (
          <>
          <span style={{ color: "#4ADE80", fontSize: "15px" }}>
            Vote enregistré. Tu peux encore changer.
          </span>
          </>
        ) : null}
        {" "}
        <div role="group" aria-label="Choix" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {" "}
          {(v.options || []).map((o, o_i) => (
            <Fragment key={o_i}>
            {" "}
            <button type="button" onClick={o.pick} aria-pressed={o.pressed} style={css(o.btnStyle)}>
              {" "}
              <span style={{ display: "flex", justifyContent: "space-between", width: "100%", gap: "8px" }}>
                <span style={{ fontWeight: "600" }}>
                  {o.label}
                </span>
                <span style={{ color: "#C4C4CC" }}>
                  <span style={css(o.bump)}>
                    {o.n}
                  </span>
                  {" · "}{o.pct}
                </span>
              </span>
              {" "}
              <span aria-hidden="true" style={{ display: "block", width: "100%", height: "8px", borderRadius: "999px", background: "#222228" }}>
                <span style={css(`display: block; ${o.barStyle}`)} />
              </span>
              {" "}
            </button>
            {" "}
            </Fragment>
          ))}
          {" "}
        </div>
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", alignItems: "center" }}>
          <span style={{ fontSize: "14px", color: "#A1A1AA" }}>
            {v.total}{" votes · en tête : "}
            <strong style={{ color: "#E7E7EA" }}>
              {v.leader}
            </strong>
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "700", color: "#4ADE80", textTransform: "uppercase", letterSpacing: ".08em" }}>
            <span className="livedot2" aria-hidden="true" />
            En direct
          </span>
        </div>
        {" "}
        {v.hasToast ? (
          <>
          <span role="status" style={css(v.toastStyle)}>
            <span aria-hidden="true" style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#261F3D", color: "#C4B5FD", fontSize: "12px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              +1
            </span>
            {v.toast}
          </span>
          </>
        ) : null}
        {" "}
      </div>
      ) : (
      <div style={{ flex: "2 1 480px", minWidth: "0", background: "#17171B", border: "1px solid #2A2A31", borderRadius: "16px", padding: "24px", color: "#A1A1AA" }}>Pas de sondage en cours pour le moment.</div>
      )}
{v.isOfficer ? (
      <div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
        {" "}
        {v.hasPoll ? (<div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "16px", padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          {" "}
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <button type="button" onClick={v.discordToggle} aria-pressed={v.discordPressed} aria-label="Envoyer le résultat sur Discord" style={css(v.switchStyle)}>
              <span style={{ width: "24px", height: "24px", borderRadius: "999px", background: "#F4F4F5" }} />
            </button>
            <h3 style={{ margin: "0", fontSize: "17px" }}>
              Résultat sur Discord
            </h3>
          </div>
          {" "}
          <div aria-label="Aperçu du message Discord" style={{ background: "#0E0E11", border: "1px solid #2A2A31", borderRadius: "12px", padding: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
            {" "}
            <div style={{ display: "flex", gap: "8px", alignItems: "baseline" }}>
              <span style={{ fontWeight: "700", color: "#C4B5FD" }}>
                RAW Planning
              </span>
              <span style={{ fontSize: "11px", padding: "1px 5px", borderRadius: "4px", background: "#261F3D", color: "#C4B5FD", fontWeight: "700" }}>
                BOT
              </span>
            </div>
            {" "}
            <span style={{ color: "#E7E7EA", fontSize: "15px" }}>
              <strong style={{ color: "#C4B5FD" }}>
                @Raid
              </strong>
              {" Sondage terminé : " + v.question + " → "}
              <strong>
                {v.leader}
              </strong>
              {" ("}{v.leaderVotes}{" votes sur "}{v.total}).
            </span>
            {" "}
          </div>
          {" "}
          {v.notSent ? (
            <>
            <button type="button" onClick={v.sendNow} style={{ minHeight: "44px", borderRadius: "10px", border: "1px solid #A78BFA", background: "transparent", color: "#C4B5FD", fontWeight: "700" }}>
              Clôturer et envoyer maintenant
            </button>
            </>
          ) : null}
          {" "}
          {v.sent ? (
            <>
            <span role="status" style={{ color: "#4ADE80", fontWeight: "600" }}>
              Envoyé sur Discord.
            </span>
            </>
          ) : null}
          {" "}
        </div>) : null}
        {" "}
        <form onSubmit={v.create} style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "16px", padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {" "}
          <h3 style={{ margin: "0", fontSize: "17px" }}>
            {"Nouveau sondage "}
            <span style={{ fontSize: "12px", color: "#A1A1AA", fontWeight: "400" }}>
              (officiers)
            </span>
          </h3>
          {" "}
          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#C4C4CC" }}>
            Question
            <input name="q" required maxLength={120} placeholder="Ex. Quel soir pour la sortie PvP ?" style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }} />
          </label>
          {" "}
          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#C4C4CC" }}>
            Choix (un par ligne)
            <textarea name="opts" required rows="3" placeholder={"Samedi 14h\nDimanche 15h"} style={{ boxSizing: "border-box", padding: "10px 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400", resize: "vertical" }} />
          </label>
          {" "}
          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#C4C4CC" }}>
            Clôture
            <input name="close" type="datetime-local" required style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }} />
          </label>
          {" "}
          <button type="submit" style={{ minHeight: "44px", border: "none", borderRadius: "10px", background: "#A78BFA", color: "#0E0E11", fontWeight: "700" }}>
            Publier le sondage
          </button>
          {" "}
        </form>
        {" "}
      </div>
      ) : null}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "8px 24px 80px" }}>
      {" "}
      <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "16px", padding: "8px 22px 4px" }}>
        {" "}
        <h2 style={{ margin: "14px 0 4px", fontSize: "18px" }}>
          Sondages terminés
        </h2>
        {" "}
        <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
          {v.closed.length === 0 ? <li style={{ padding: "14px 0", color: "#A1A1AA" }}>Aucun sondage terminé pour l'instant.</li> : null}
          {v.closed.map((c) => (
          <li key={c.id} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "6px 16px", padding: "14px 0", borderBottom: "1px solid #2A2A31" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: "600" }}>
                {c.question}
              </span>
              <span style={{ fontSize: "14px", color: "#4ADE80" }}>
                {c.result}
              </span>
            </div>
            <span style={{ fontSize: "13px", color: "#A1A1AA" }}>
              {c.when}
            </span>
          </li>
          ))}
        </ul>
        {" "}
      </div>
      {" "}
    </section>
    </>
  );
}
