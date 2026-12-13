// Généré depuis la maquette (Recrutement.dc.html) puis adapté à la main.
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { css } from '../lib/css.js';

export default function ViewRecrutement({ v }) {
  return (
    <>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
      {" "}
      <h1 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "52px", color: "#F4F4F5" }}>
        Rejoindre les RAW
      </h1>
      {" "}
      <p style={{ margin: "0", color: "#C4C4CC", fontSize: "18px", maxWidth: "680px" }}>
        On cherche des joueurs réguliers, de bonne humeur, à l'aise en PvE comme en PvP et prêts à apprendre les strats. Le niveau s'acquiert, l'état d'esprit beaucoup moins.
      </p>
      {" "}
    </section>
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px 24px 80px", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
      {" "}
      <div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {" "}
          <h2 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "26px", color: "#F4F4F5" }}>
            Nos besoins
          </h2>
          {" "}
          <div style={{ position: "relative", overflowX: "auto", border: "1px solid #2A2A31", borderRadius: "14px" }}>
            {" "}
            <table className="t" style={{ width: "100%", background: "#17171B", fontSize: "15px" }}>
              <thead>
                <tr>
                  <th scope="col" style={{ width: "38%", textAlign: "left", padding: "12px 18px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Classe
                  </th>
                  <th scope="col" style={{ width: "24%", textAlign: "left", padding: "12px 18px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Rôle
                  </th>
                  <th scope="col" style={{ width: "38%", textAlign: "left", padding: "12px 18px", borderBottom: "1px solid #2A2A31", color: "#A1A1AA", fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody>
                {v.needs.map((n) => (
                <tr key={n.name}>
                  <th scope="row" style={{ textAlign: "left", padding: "14px 18px", borderBottom: "1px solid #2A2A31", fontWeight: "600" }}>
                    {n.name}
                  </th>
                  <td style={{ padding: "14px 18px", borderBottom: "1px solid #2A2A31", color: n.color }}>
                    {n.role}
                  </td>
                  <td style={{ padding: "14px 18px", borderBottom: "1px solid #2A2A31" }}>
                    <span style={css(n.style)}>
                      {n.status}
                    </span>
                  </td>
                </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {" "}
        <div style={{ background: "#17171B", border: "1px solid #2A2A31", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {" "}
          <h2 style={{ margin: "0", fontSize: "19px" }}>
            Ce qu'on attend
          </h2>
          {" "}
          <ul style={{ margin: "0", paddingLeft: "20px", color: "#C4C4CC", display: "flex", flexDirection: "column", gap: "6px" }}>
            <li>
              Au moins deux soirs par semaine entre mercredi et dimanche
            </li>
            <li>
              Un micro et le Discord de la guilde
            </li>
            <li>
              Remplir ses dispos sur le planning avant mardi soir
            </li>
            <li>
              Un mois d'essai, puis vote des officiers
            </li>
          </ul>
        </div>
        {" "}
      </div>
      {" "}
      <div style={{ flex: "1 1 480px", minWidth: "0", background: "#17171B", border: "1px solid #3B3157", borderRadius: "18px", padding: "32px" }}>
        {" "}
        {v.sent ? (
          <>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", alignItems: "flex-start", padding: "24px 0" }}>
            {" "}
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#9BD39B" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M8 12l3 3 5-6" />
            </svg>
            {" "}
            <h2 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "28px", color: "#F4F4F5" }}>
              Candidature envoyée
            </h2>
            {" "}
            <p style={{ margin: "0", color: "#C4C4CC" }}>
              Un officier te contacte sur Discord sous 48h pour un petit échange et une sortie test.
            </p>
            {" "}
            <button type="button" onClick={v.reset} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "10px", border: "1px solid #3C3C45", background: "transparent", color: "#E7E7EA", fontWeight: "600" }}>
              Envoyer une autre candidature
            </button>
            {" "}
          </div>
          {" "}
          </>
        ) : null}
        {" "}
        {v.notSent ? (
          <>
          {" "}
          <form onSubmit={v.submit} style={{ position: "relative", display: "flex", flexDirection: "column", gap: "18px" }}>
            {" "}
            <h2 style={{ margin: "0", fontFamily: "Chakra Petch, sans-serif", fontSize: "26px", color: "#F4F4F5" }}>
              Candidature
            </h2>
            {" "}
            <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
              <label>
                Ne pas remplir
                <input name="website" tabIndex="-1" autoComplete="off" />
              </label>
            </div>
            {" "}
            {v.hasErrors ? (
              <>
              <div role="alert" style={{ padding: "14px 16px", borderRadius: "10px", background: "#2E1F1A", border: "1px solid #7A4A36", color: "#F3C7B5", fontSize: "14px" }}>
                <strong>
                  À corriger avant l'envoi :
                </strong>
                <ul style={{ margin: "6px 0 0", paddingLeft: "18px" }}>
                  {(v.errors || []).map((er, er_i) => (
                    <Fragment key={er_i}>
                    <li>
                      {er.t}
                    </li>
                    </Fragment>
                  ))}
                </ul>
              </div>
              </>
            ) : null}
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
              {" "}
              <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#C4C4CC" }}>
                Nom du personnage
                <input required name="perso" autoComplete="off" pattern="[A-Za-zÀ-ÿ]{3,16}" title="3 à 16 lettres, sans espace ni chiffre" placeholder="Ex. Ysolde" style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }} />
              </label>
              {" "}
              <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#C4C4CC" }}>
                Pseudo Discord
                <input required name="discord" pattern="[a-z0-9._]{2,32}" title="Pseudo Discord : 2 à 32 caractères, minuscules, chiffres, point ou tiret bas" placeholder="Ex. ysolde" style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }} />
              </label>
              {" "}
              <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#C4C4CC" }}>
                Classe
                <select name="classe" required defaultValue={v.classe} style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }}>
                  <option value="">
                    Choisis ta classe
                  </option>
                  <option>
                    Cleric
                  </option>
                  <option>
                    Chanter
                  </option>
                  <option>
                    Templar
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
              <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#C4C4CC" }}>
                CP (puissance de combat)
                <input name="cp" inputMode="numeric" pattern="[0-9 ]{4,7}" title="Un nombre, par exemple 48 200" placeholder="Ex. 48 200" style={{ minHeight: "44px", boxSizing: "border-box", padding: "0 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400" }} />
              </label>
              {" "}
            </div>
            {" "}
            <fieldset style={{ border: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
              <legend style={{ fontSize: "14px", fontWeight: "600", color: "#C4C4CC", marginBottom: "8px" }}>
                Mode visé
              </legend>
              {" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {" "}
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "0 12px", border: "1px solid #3C3C45", borderRadius: "8px", fontSize: "14px" }}>
                  <input type="radio" name="m" value="Normal" required />
                  {" Normal"}
                </label>
                {" "}
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "0 12px", border: "1px solid #3C3C45", borderRadius: "8px", fontSize: "14px" }}>
                  <input type="radio" name="m" value="Hard" required />
                  {" Hard"}
                </label>
                {" "}
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "0 12px", border: "1px solid #3C3C45", borderRadius: "8px", fontSize: "14px" }}>
                  <input type="radio" name="m" value="Normal + Hard" required />
                  {" Normal + Hard"}
                </label>
                {" "}
              </div>
            </fieldset>
            {" "}
            <fieldset style={{ border: "none", margin: "0", padding: "0" }}>
              <legend style={{ fontSize: "14px", fontWeight: "600", color: "#C4C4CC", marginBottom: "8px" }}>
                Soirs disponibles
              </legend>
              {" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "0 12px", border: "1px solid #3C3C45", borderRadius: "8px", fontSize: "14px" }}>
                  <input type="checkbox" name="d" value="Mer" />
                  {" Mer"}
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "0 12px", border: "1px solid #3C3C45", borderRadius: "8px", fontSize: "14px" }}>
                  <input type="checkbox" name="d" value="Jeu" />
                  {" Jeu"}
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "0 12px", border: "1px solid #3C3C45", borderRadius: "8px", fontSize: "14px" }}>
                  <input type="checkbox" name="d" value="Ven" />
                  {" Ven"}
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "0 12px", border: "1px solid #3C3C45", borderRadius: "8px", fontSize: "14px" }}>
                  <input type="checkbox" name="d" value="Sam" />
                  {" Sam"}
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "0 12px", border: "1px solid #3C3C45", borderRadius: "8px", fontSize: "14px" }}>
                  <input type="checkbox" name="d" value="Dim" />
                  {" Dim"}
                </label>
              </div>
            </fieldset>
            {" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: "600", color: "#C4C4CC" }}>
              Pourquoi nous ?
              <textarea name="msg" rows="4" minLength="20" maxLength="500" required placeholder="Quelques mots sur toi et ce que tu cherches (20 à 500 caractères)" style={{ boxSizing: "border-box", padding: "10px 12px", borderRadius: "8px", border: "1px solid #3C3C45", background: "#0E0E11", color: "#E7E7EA", fontSize: "15px", fontWeight: "400", resize: "vertical" }} />
            </label>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", color: "#A1A1AA" }}>
              {"Tes réponses ne servent qu'à étudier ta candidature. Elles sont lues par les officiers et effacées 30 jours après notre réponse. Formulaire protégé contre le spam, sans captcha. "}
              <Link to="/confidentialite">
                Confidentialité
              </Link>
            </p>
            {" "}
            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "#C4C4CC" }}>
              <input type="checkbox" name="consent" required style={{ width: "20px", height: "20px", margin: "1px 0 0", accentColor: "#A78BFA" }} />
              J'accepte que RAW garde ces infos le temps d'étudier ma candidature.
            </label>
            {" "}
            <button type="submit" disabled={v.busy} style={{ minHeight: "48px", border: "none", borderRadius: "10px", background: "#A78BFA", color: "#0E0E11", fontSize: "16px", fontWeight: "700" }}>
              {v.busy ? "Envoi…" : "Envoyer ma candidature"}
            </button>
            {" "}
          </form>
          {" "}
          </>
        ) : null}
        {" "}
      </div>
      {" "}
    </section>
    </>
  );
}
