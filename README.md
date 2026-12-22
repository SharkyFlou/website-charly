# website-charly

Site personnel pour me présenter, mes projets, mes compétences et mon parcours.

> Disponible en ligne sur [charlyflu.fr](https://charlyflu.fr) !

## Stack technique

- **React 19** + **TypeScript** (mode strict)
- **Vite** comme bundler et serveur de développement
- **React Router** pour la navigation
- **react-i18next** pour l'internationalisation (FR / EN)
- **Vitest** + **Testing Library** pour les tests
- **ESLint** + **Prettier** + **Husky** + **lint-staged** pour la qualité de code

Les animations sont en CSS, sans bibliothèque, et respectent le réglage « réduire les animations ».

## Démarrage rapide

Il faut **Node.js 24** ou plus récent.

```bash
cd front
npm install
npm run dev
```

Le site s'ouvre sur [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

Tous les scripts sont à lancer depuis le dossier `front/`.

| Commande                | Description                                                |
| ----------------------- | ---------------------------------------------------------- |
| `npm run dev`           | Démarre le serveur de développement                        |
| `npm run build`         | Vérifie les types, puis génère le site dans `dist/`        |
| `npm run preview`       | Sert localement le site généré                             |
| `npm run typecheck`     | Vérifie les types TypeScript                               |
| `npm run lint`          | Lance ESLint (échoue au moindre avertissement)             |
| `npm run lint:fix`      | Corrige ce qu'ESLint sait corriger seul                    |
| `npm run format`        | Formate le code avec Prettier                              |
| `npm run format:check`  | Vérifie le formatage sans rien modifier                    |
| `npm test`              | Lance les tests une fois                                   |
| `npm run test:watch`    | Relance les tests à chaque modification                    |
| `npm run test:coverage` | Lance les tests et échoue si la couverture passe sous 90 % |

`npm install` active aussi le hook de pre-commit, qui corrige et formate les fichiers modifiés.

## Structure du projet

```
front/
├── index.html           # Page HTML : titre, description, aperçu de partage
├── vite.config.ts       # Build, tests et politique de sécurité (CSP)
├── public/              # Fichiers servis tels quels (images, 404.html, sitemap...)
└── src/
    ├── main.tsx         # Point d'entrée
    ├── App.tsx          # Routes
    ├── pages/           # Accueil, jeux, confidentialité, page introuvable
    ├── games/           # Liste des jeux et cadre qui les affiche
    ├── components/
    │   ├── layout/      # Barre de navigation, pied de page, bandeau de consentement
    │   ├── sections/    # Sections de l'accueil
    │   ├── ui/          # Composants réutilisables (onglets, diaporama...)
    │   └── effects/     # Pluie de saison
    ├── data/            # Projets, compétences, parcours
    ├── hooks/           # Hooks React (thème, langue, consentement...)
    ├── i18n/            # Choix de la langue
    ├── locales/         # Textes FR / EN
    ├── styles/          # Styles globaux et couleurs
    └── utils/           # Fonctions utilitaires
```

## Déploiement

Chaque arrivée sur `main` met le site en ligne, si le lint, les tests et le build passent. Tout est
dans [ci.yml](.github/workflows/ci.yml) : le site généré est poussé sur la branche `gh-pages`, que
GitHub Pages sert sur charlyflu.fr. Pour relancer une mise en ligne sans rien changer, utiliser le
bouton « Run workflow » de l'onglet Actions.

GitHub Pages ne connaît pas les routes du site et répond par une page 404 à `/privacy`, par exemple.
[404.html](front/public/404.html) renvoie alors vers l'accueil en gardant le chemin demandé, que
[spaRedirect.ts](front/src/utils/spaRedirect.ts) restaure avant le démarrage du routeur.

## Ajouter un projet, une étape ou une compétence

1. Ajouter l'entrée dans [front/src/data/](front/src/data/).
2. Ajouter ses textes dans les deux fichiers de [front/src/locales/](front/src/locales/).
3. Ajouter ses images dans `front/public/images/`, au format WebP (1200 px de large au plus).

Les tests signalent une image manquante ou un texte oublié dans une langue. Dans un texte, un lien
s'écrit `<nom>texte</nom>`, et l'adresse va dans le champ `links` de l'entrée.

## Hidden Games

Un lien discret en pied de page mène vers `/hidden-games`, qui liste les mini-jeux. Chaque jeu vit
dans son propre dépôt et s'affiche dans une iframe : [RPS](https://github.com/SharkyFlou/RPS) pour
Rock Paper Scissors War. Pour en ajouter un, il suffit d'une entrée dans
[games.ts](front/src/games/games.ts) et de ses deux textes.

Le site ouvre le jeu avec `?language=fr&theme=dark`, puis échange deux messages avec lui
(`postMessage`) :

- site vers jeu : `{ type: 'rps:settings', language, theme }`, quand le visiteur change un réglage ;
- jeu vers site : `{ type: 'rps:height', height }`, pour que le cadre prenne la bonne hauteur.

## Vie privée

**Google Analytics** n'est chargé qu'après l'accord du visiteur, demandé par un bandeau et modifiable
depuis le pied de page. Le choix est gardé six mois. Le code est dans
[useConsent.ts](front/src/hooks/useConsent.ts) et [analytics.ts](front/src/utils/analytics.ts), et
la page `/privacy` explique le tout aux visiteurs.
