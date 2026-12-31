# Planning d'équipe — Cité des Métiers de Charleroi

Application web de planning d'équipe (GitHub Pages + Supabase).

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page : en-tête, menu, conteneurs des vues, fenêtres (dialogues). |
| `app.css` | Toute la mise en forme (thèmes clair/sombre, mises en page, impression). |
| `app.js` | Toute la logique : connexion Supabase, vues, encodage, paramètres, historique… |
| `cite.js` | Dessin au trait de Charleroi pour la page de bienvenue et la connexion, et décors des jours fériés (aucune donnée du planning). |
| `guard.js` | Garde-fou : refuse l'affichage dans un cadre d'un site inconnu (sauf Teams / SharePoint). |
| `vendor/` | Bibliothèques hébergées localement (Supabase, XLSX), vérifiées par `integrity`, avec leurs licences. |
| `apple-touch-icon.png`, `icon-*.png` | Icônes (onglet, écran d'accueil, application installée). |
| `icone.js`, `icones/` | Icône selon la saison et les fêtes : dates dans `icone.js`, dessins et manifestes dans `icones/`. |
| `manifest.webmanifest` | Rend l'app installable (ordinateur, Android, iPhone). |
| `sw.js` | Service worker : garde une copie de l'application (pas des données) pour l'ouvrir hors ligne ; « réseau d'abord », donc toujours la dernière version quand on est en ligne. |

## Mise à jour

- `index.html` charge `app.css?v=…`, `app.js?v=…`, `cite.js?v=…` et `icone.js?v=…` : le suffixe `v` est une empreinte du fichier.
  Le changer à chaque modification force les navigateurs à recharger la nouvelle version.
- La page déclare une Content-Security-Policy : seuls les scripts du site lui-même sont exécutés.
  Tout nouveau script doit donc être un fichier du dépôt (pas de `<script>` en ligne, pas de `onclick="…"`).
- Ne jamais placer dans ce dépôt public : clé secrète Supabase (`service_role`), fichiers SQL,
  exports ou sauvegardes du planning.
