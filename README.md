# Site de la Légion RAW (Aion 2 · Odar · Asmodiens)

Vite + React, Firebase (Firestore, Europe), connexion Discord, hébergé sur Vercel.

## Lancer en local

```bash
npm install
npm run dev
```

Avec `VITE_DEMO=1` (`VITE_DEMO=1 npm run dev`), le site démarre en **mode démo** : données fictives
dans le navigateur, connexion simulée (Commandant). Bouton « Remettre à zéro » dans le bandeau.

## Mise en ligne

1. **Firebase** (console.firebase.google.com) : créer un projet, activer Firestore
   en région `europe-west` (eur3 ou europe-west9), coller `firestore.rules` dans l'onglet Règles,
   activer Authentication (aucun fournisseur à cocher : on utilise des jetons personnalisés),
   ajouter une appli Web (donne les `VITE_FIREBASE_*`), puis Paramètres > Comptes de service >
   Générer une clé privée (donne `FIREBASE_SERVICE_ACCOUNT`).
2. **Discord** (discord.com/developers) : créer une application. OAuth2 > Redirects :
   `https://<site>/api/auth/callback`. Récupérer Client ID / Secret. Ajouter un bot au serveur
   (lecture du salon d'actus). Activer le mode développeur dans Discord pour copier les ID
   du serveur, des rôles @RAW / Officier d'élite / Commandant et du salon d'actus.
   Créer deux webhooks : salon raid et salon officiers.
3. **Vercel** : importer ce dépôt, renseigner toutes les variables de `.env.example`, déployer.
4. **GitHub** > Settings > Secrets > Actions : `SITE_URL` et `CRON_SECRET` (même valeur que sur Vercel).
   Le rappel de raid, la clôture des sondages, les actus et la purge RGPD tournent toutes les heures ;
   la sauvegarde Firestore chaque mardi soir (artefact gardé 8 semaines).

## Organisation

- `src/pages` : logique des pages · `src/views` : rendu (issu de la maquette)
- `src/lib/db.js` : Firestore ou démo, même API
- `api/` : fonctions serveur (connexion Discord, candidatures, sondages, cron, sauvegarde)
- `tools/convert.mjs` : conversion des pages de la maquette en JSX

## À compléter avant l'ouverture

- Confidentialité et CGU : nom du responsable, adresse de contact, date de mise en ligne.
- Lien d'invitation Discord (page Liens utiles).
