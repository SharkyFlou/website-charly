export type Game = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  // Chaque jeu vit dans son propre dépôt et s'affiche dans une iframe (voir GameFrame).
  url: string;
};

export const games: Game[] = [
  {
    id: 'rock-paper-scissors-war',
    titleKey: 'games_rps_war_title',
    descriptionKey: 'games_rps_war_desc',
    url: 'https://sharkyflou.github.io/RPS/',
  },
];

export const findGame = (id?: string) => games.find((game) => game.id === id);
