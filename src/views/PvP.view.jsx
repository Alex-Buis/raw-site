// Généré depuis la maquette (PvP.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { css } from '../lib/css.js';

export default function ViewPvP({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px 8px", display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "flex-end", justifyContent: "space-between" }}>
      {" "}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: "1 1 480px" }}>
        {" "}
        <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#4ADE80", fontWeight: "600" }}>
          Espace membres
        </span>
        {" "}
        <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "46px", color: "#F4F4F5" }}>
          Planning PvP
        </h1>
        {" "}
        <p style={{ margin: "0", color: "#C4C4CC" }}>
          Sorties en groupe dans les Abysses et au champ de bataille 10v10. Mêmes dispos que pour le raid, remise à zéro mercredi à 8h.
        </p>
        {" "}
      </div>
      {" "}
      <div role="group" aria-label="Activité" style={{ display: "inline-flex", gap: "4px", padding: "4px", borderRadius: "10px", background: "#17171B", border: "1px solid #2A2A31" }}>
        {" "}
        {(v.acts || []).map((m, m_i) => (
          <Fragment key={m_i}>
          <button type="button" onClick={m.pick} aria-pressed={m.pressed} style={css(m.style)}>
            {m.label}
          </button>
          </Fragment>
        ))}
        {" "}
      </div>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px" }}>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "8px", marginBottom: "14px" }}>
        {" "}
        <h2 style={{ margin: "0", fontSize: "20px" }}>
          Récap de la semaine
        </h2>
        {" "}
        <span style={{ color: "#A1A1AA", fontSize: "14px" }}>
          {v.actName}{" : il faut "}{v.actNeed}{" joueurs par "}{v.unit}, toutes classes confondues
        </span>
        {" "}
      </div>
      {" "}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px" }}>
        {" "}
        {(v.recap || []).map((r, r_i) => (
          <Fragment key={r_i}>
          {" "}
          <div style={css(r.cardStyle)}>
            {" "}
            <div>
              <div style={{ fontWeight: "700" }}>
                {r.day}
              </div>
              <div style={{ fontSize: "13px", color: "#A1A1AA" }}>
                {r.date}
              </div>
            </div>
            {" "}
            <span style={css(r.badgeStyle)}>
              {r.status}
            </span>
            {" "}
            <span style={{ fontSize: "14px", fontWeight: "600" }}>
              {r.window}
            </span>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {" "}
              <div aria-hidden="true" style={{ display: "flex", gap: "1px" }}>
                {(r.bars || []).map((b, b_i) => (
                  <Fragment key={b_i}>
                  <span style={css(b.style)} />
                  </Fragment>
                ))}
              </div>
              {" "}
              <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#A1A1AA" }}>
                <span>
                  8h
                </span>
                <span>
                  14h
                </span>
                <span>
                  20h
                </span>
                <span>
                  2h
                </span>
              </div>
              {" "}
            </div>
            {" "}
            <span style={{ fontSize: "12px", color: "#C4C4CC" }}>
              {r.missing}
            </span>
            {" "}
          </div>
          {" "}
          </Fragment>
        ))}
        {" "}
      </div>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "12px", fontSize: "13px", color: "#C4C4CC" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "14px", height: "10px", borderRadius: "2px", background: "#4ADE80" }} />
          2 groupes ou équipes
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "14px", height: "10px", borderRadius: "2px", background: "#A78BFA" }} />
          1 groupe ou équipe
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "14px", height: "10px", borderRadius: "2px", background: "#2C2C33" }} />
          pas assez de monde
        </span>
        <span>
          Chaque barre = 30 min, de 8h à 2h
        </span>
      </div>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px" }}>
      {" "}
      <form onSubmit={v.add} style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "20px", display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "flex-end" }}>
        {" "}
        <h2 style={{ margin: "0", fontSize: "18px", flex: "1 1 100%" }}>
          Ajouter un personnage
        </h2>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#C4C4CC", flex: "1 1 150px" }}>
          Nom
          <input name="pname" required placeholder="Ex. Ysolde" style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }} />
        </label>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#C4C4CC", flex: "1 1 150px" }}>
          Classe
          <select name="pcls" style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }}>
            <option>
              Templar
            </option>
            <option>
              Chanter
            </option>
            <option>
              Cleric
            </option>
            <option>
              Gladiator
            </option>
            <option>
              Assassin
            </option>
            <option>
              Ranger
            </option>
            <option>
              Sorcerer
            </option>
            <option>
              Spiritmaster
            </option>
            <option>
              Brawler
            </option>
          </select>
        </label>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#C4C4CC", flex: "1 1 150px" }}>
          CP
          <input name="pcp" inputMode="numeric" placeholder="Ex. 48 000" style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }} />
        </label>
        {" "}
        <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#C4C4CC", flex: "1 1 150px" }}>
          Mode
          <select name="pmode" style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }}>
            <option value="NH">
              Normal + Hard
            </option>
            <option value="N">
              Normal
            </option>
            <option value="H">
              Hard
            </option>
          </select>
        </label>
        {" "}
        <button type="submit" style={{ minHeight: "44px", padding: "0 22px", border: "none", borderRadius: "10px", background: "#A78BFA", color: "#0E0E11", fontWeight: "700", fontSize: "15px" }}>
          Ajouter
        </button>
        {" "}
      </form>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px" }}>
      {" "}
      {v.hasEd ? (
        <>
        {" "}
        <div style={{ background: "#17171B", border: "1px solid #3B3157", borderRadius: "16px", padding: "22px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
            {" "}
            <h2 style={{ margin: "0", fontSize: "20px", display: "flex", alignItems: "center", gap: "12px" }}>
              {"Dispos de "}
              <span style={{ color: "#C4B5FD" }}>
                {v.edName}
              </span>
              <span role="status" style={css(v.savedStyle)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12l5 5L20 7" style={{ strokeDasharray: "24", strokeDashoffset: "24", animation: "tickdraw .4s ease-out .05s forwards" }} />
                </svg>
                Enregistré
              </span>
            </h2>
            {" "}
            <span style={{ color: "#A1A1AA", fontSize: "14px" }}>
              Clique ou glisse sur les cases pour colorier tes demi-heures dispo. Reclique pour effacer.
            </span>
            {" "}
          </div>
          {" "}
          <div style={{ overflowX: "auto" }}>
            {" "}
            <div className="ged" onMouseLeave={v.stopPaint} style={{ minWidth: "900px", display: "flex", flexDirection: "column", gap: "14px", userSelect: "none" }}>
              {" "}
              <div className="ghead" aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {" "}
                <div style={{ display: "flex", gap: "3px" }}>
                  <span style={{ flex: "8 1 0", padding: "4px 8px", borderRadius: "6px", background: "#1E1E23", fontSize: "12px", fontWeight: "600", color: "#C4C4CC" }}>
                    Matin
                  </span>
                  <span style={{ flex: "12 1 0", padding: "4px 8px", borderRadius: "6px", background: "#222228", fontSize: "12px", fontWeight: "600", color: "#C4C4CC" }}>
                    Après-midi
                  </span>
                  <span style={{ flex: "12 1 0", padding: "4px 8px", borderRadius: "6px", background: "#261F3D", fontSize: "12px", fontWeight: "600", color: "#C4C4CC" }}>
                    Soirée
                  </span>
                  <span style={{ flex: "4 1 0", padding: "4px 8px", borderRadius: "6px", background: "#1E1E23", fontSize: "12px", fontWeight: "600", color: "#C4C4CC" }}>
                    Nuit
                  </span>
                </div>
                {" "}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#A1A1AA" }}>
                  {(v.hours || []).map((h, h_i) => (
                    <Fragment key={h_i}>
                    <span style={{ width: "0", whiteSpace: "nowrap" }}>
                      {h.h}
                    </span>
                    </Fragment>
                  ))}
                  <span style={{ width: "0", whiteSpace: "nowrap", direction: "rtl" }}>
                    2h
                  </span>
                </div>
                {" "}
              </div>
              {" "}
              {(v.grid || []).map((g, g_i) => (
                <Fragment key={g_i}>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {" "}
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 10px" }}>
                    {" "}
                    <span className="gday" style={{ fontWeight: "600", minWidth: "150px" }}>
                      {g.day}{" "}
                      <span style={{ fontWeight: "400", color: "#A1A1AA", fontSize: "13px" }}>
                        {g.date}
                      </span>
                    </span>
                    {" "}
                    <span className="gsum" style={{ fontSize: "13px", color: "#C4B5FD", marginRight: "auto" }}>
                      {g.summary}
                    </span>
                    <span className="gdaybtns" style={{ display: "contents" }}>
                      {" "}
                      <button type="button" onClick={g.am} aria-label={g.amLabel} style={{ minHeight: "36px", padding: "0 10px", borderRadius: "8px", border: "1px solid #3C3C45", background: "transparent", color: "#C4C4CC", fontSize: "12px", fontWeight: "600" }}>
                        Matin
                      </button>
                      {" "}
                      <button type="button" onClick={g.pm} aria-label={g.pmLabel} style={{ minHeight: "36px", padding: "0 10px", borderRadius: "8px", border: "1px solid #3C3C45", background: "transparent", color: "#C4C4CC", fontSize: "12px", fontWeight: "600" }}>
                        Après-midi
                      </button>
                      {" "}
                      <button type="button" onClick={g.all} aria-label={g.allLabel} style={{ minHeight: "36px", padding: "0 10px", borderRadius: "8px", border: "1px solid #3C3C45", background: "transparent", color: "#C4C4CC", fontSize: "12px", fontWeight: "600" }}>
                        Soirée raid
                      </button>
                      {" "}
                      <button type="button" onClick={g.copy} aria-label={g.copyLabel} style={{ minHeight: "36px", padding: "0 10px", borderRadius: "8px", border: "1px solid #3C3C45", background: "transparent", color: "#C4C4CC", fontSize: "12px", fontWeight: "600" }}>
                        Copier partout
                      </button>
                      {" "}
                      <button type="button" onClick={g.clear} aria-label={g.clearLabel} style={{ minHeight: "36px", padding: "0 10px", borderRadius: "8px", border: "1px solid #3C3C45", background: "transparent", color: "#C4C4CC", fontSize: "12px", fontWeight: "600" }}>
                        Effacer
                      </button>
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className="gcells" role="group" aria-label={g.day} style={{ display: "flex", gap: "2px" }}>
                    {(g.cells || []).map((c, c_i) => (
                      <Fragment key={c_i}>
                      <button type="button" onMouseDown={c.down} onMouseEnter={c.enter} onClick={c.key} aria-pressed={c.pressed} aria-label={c.aria} style={css(c.style)}>
                        <span className="gct" aria-hidden="true">
                          {c.t}
                        </span>
                      </button>
                      </Fragment>
                    ))}
                  </div>
                  {" "}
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
        </>
      ) : null}
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 80px" }}>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "8px", marginBottom: "14px" }}>
        {" "}
        <h2 style={{ margin: "0", fontSize: "20px" }}>
          {"Disponibilités · "}{v.count}{" personnages"}
        </h2>
        {" "}
        <span style={{ color: "#A1A1AA", fontSize: "14px" }}>
          Clique sur « Modifier » pour remplir les dispos d'un perso.
        </span>
        {" "}
      </div>
      {" "}
      <div style={{ overflowX: "auto", border: "1px solid #2A2A31", borderRadius: "14px" }}>
        {" "}
        <table className="t" style={{ width: "100%", minWidth: "1100px", background: "#17171B", fontSize: "15px" }}>
          <thead>
            <tr>
              <th scope="col" style={{ width: "20%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Personnage
              </th>
              <th scope="col" style={{ width: "8%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Rôle
              </th>
              <th scope="col" style={{ width: "8%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Mer 9
              </th>
              <th scope="col" style={{ width: "8%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Jeu 10
              </th>
              <th scope="col" style={{ width: "8%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Ven 11
              </th>
              <th scope="col" style={{ width: "8%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Sam 12
              </th>
              <th scope="col" style={{ width: "8%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Dim 13
              </th>
              <th scope="col" style={{ width: "8%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Lun 14
              </th>
              <th scope="col" style={{ width: "8%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Mar 15
              </th>
              <th scope="col" style={{ width: "16%", textAlign: "left", padding: "12px 8px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {(v.rows || []).map((c, c_i) => (
              <Fragment key={c_i}>
              <tr style={css(c.rowStyle)}>
                <th scope="row" style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #2A2A31", paddingLeft: "14px" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontWeight: "600" }}>
                      {c.name}
                    </span>
                    <span style={{ fontSize: "12px", fontWeight: "400", color: "#A1A1AA" }}>
                      {c.sub}
                    </span>
                  </div>
                </th>
                <td style={{ padding: "8px", borderBottom: "1px solid #2A2A31" }}>
                  <span style={css(c.roleStyle)}>
                    {c.role}
                  </span>
                </td>
                {(c.days || []).map((d, d_i) => (
                  <Fragment key={d_i}>
                  <td style={{ padding: "8px", borderBottom: "1px solid #2A2A31" }}>
                    <span style={css(d.style)}>
                      {d.text}
                    </span>
                  </td>
                  </Fragment>
                ))}
                <td style={{ padding: "8px", borderBottom: "1px solid #2A2A31" }}>
                  {c.claim ? (
                  <button type="button" onClick={c.claim} style={{ minHeight: "44px", padding: "0 12px", borderRadius: "8px", border: "1px solid #4ADE80", background: "transparent", color: "#4ADE80", fontSize: "13px", fontWeight: "600" }}>C'est moi</button>
                  ) : null}
                  {c.canEdit ? (
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button type="button" onClick={c.edit} aria-label={c.editLabel} style={css(c.editStyle)}>
                      {c.editText}
                    </button>
                    <button type="button" onClick={c.remove} aria-label={c.removeLabel} style={{ width: "44px", height: "44px", borderRadius: "8px", border: "1px solid #3C3C45", background: "transparent", color: "#A1A1AA", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                      </svg>
                    </button>
                  </div>
                  ) : null}
                </td>
              </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      {" "}
    </section>
    </>
  );
}
