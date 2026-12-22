import { LANGUAGES, type ProgrammingLanguage } from './languages';

export type Project = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  altKey: string;
  slides: string[];
  date: number;
  languages: ProgrammingLanguage[];
  // Absent quand le dépôt n'est pas public : le projet s'affiche alors sans lien.
  path?: string;
  rating: number;
};

const buildSlides = (folder: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/images/projects/${folder}-${i + 1}.webp`);

export const PROJECTS: Project[] = [
  {
    id: 'chess',
    titleKey: 'project_chess_title',
    descriptionKey: 'project_chess_desc',
    altKey: 'project_chess_img_alt',
    slides: buildSlides('chess', 5),
    date: 2023,
    languages: [LANGUAGES.java, LANGUAGES.javaSwing, LANGUAGES.sqlite],
    path: 'https://github.com/SharkyFlou/chess-game',
    rating: 2,
  },
  {
    id: 'espagnol',
    titleKey: 'project_espagnol_title',
    descriptionKey: 'project_espagnol_desc',
    altKey: 'project_espagnol_img_alt',
    slides: buildSlides('espagnol', 4),
    date: 2022,
    languages: [LANGUAGES.csharp, LANGUAGES.winForm],
    path: 'https://github.com/SharkyFlou/Espagnol-Super-Facil',
    rating: 3,
  },
  {
    id: 'mars',
    titleKey: 'project_mars_title',
    descriptionKey: 'project_mars_desc',
    altKey: 'project_mars_img_alt',
    slides: buildSlides('marsgriculteur', 5),
    date: 2022,
    languages: [LANGUAGES.unity, LANGUAGES.csharp, LANGUAGES.mysql],
    path: 'https://github.com/SharkyFlou/mars-griculteur',
    rating: 4,
  },
  {
    id: 'spotidata',
    titleKey: 'project_spotidata_title',
    descriptionKey: 'project_spotidata_desc',
    altKey: 'project_spotidata_img_alt',
    slides: buildSlides('spotidata', 5),
    date: 2023,
    languages: [LANGUAGES.nodejs, LANGUAGES.react, LANGUAGES.express, LANGUAGES.javascript],
    path: 'https://github.com/HugoLAMOUREUX/Spotidata',
    rating: 4,
  },
  {
    id: 'asteroids',
    titleKey: 'project_asteroids_title',
    descriptionKey: 'project_asteroids_desc',
    altKey: 'project_asteroids_img_alt',
    slides: buildSlides('rec-asteroids', 3),
    date: 2022,
    languages: [LANGUAGES.c, LANGUAGES.ncurses],
    path: 'https://github.com/SharkyFlou/asteroids-algo',
    rating: 2,
  },
  {
    id: 'iastucieux',
    titleKey: 'project_iastucieux_title',
    descriptionKey: 'project_iastucieux_desc',
    altKey: 'project_iastucieux_img_alt',
    slides: buildSlides('iastucieux', 4),
    date: 2024,
    languages: [LANGUAGES.python, LANGUAGES.llama2, LANGUAGES.automatic1111],
    rating: 5,
  },
  {
    id: 'portfolio',
    titleKey: 'project_portfolio_title',
    descriptionKey: 'project_portfolio_desc',
    altKey: 'project_portfolio_img_alt',
    slides: buildSlides('portfolio', 4),
    date: 2024,
    languages: [LANGUAGES.react, LANGUAGES.javascript, LANGUAGES.css, LANGUAGES.html],
    path: 'https://github.com/SharkyFlou/website-charly',
    rating: 4,
  },
  {
    id: 'slidingbg',
    titleKey: 'project_slidingbg_title',
    descriptionKey: 'project_slidingbg_desc',
    altKey: 'project_slidingbg_img_alt',
    slides: buildSlides('slidingbg', 7),
    date: 2025,
    languages: [LANGUAGES.unity, LANGUAGES.csharp],
    path: 'https://github.com/SharkyFlou/slidingBurger',
    rating: 4,
  },
  {
    id: 'hexavore',
    titleKey: 'project_hexavore_title',
    descriptionKey: 'project_hexavore_desc',
    altKey: 'project_hexavore_img_alt',
    slides: buildSlides('hexavore', 4),
    date: 2026,
    languages: [LANGUAGES.kotlin, LANGUAGES.jetpackCompose],
    path: 'https://github.com/hexavore-app/hexavore',
    rating: 5,
  },
];
