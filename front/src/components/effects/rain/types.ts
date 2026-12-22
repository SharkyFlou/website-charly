export type Point = { x: number; y: number };

// Éclaboussure : une onde qui s'élargit quand une goutte touche le sol.
export type Splash = { x: number; y: number; age: number; life: number; radius: number };

// Une onde du vent : amplitude, fréquence et phase, tirées au hasard.
export type WindWave = { gain: number; freq: number; phase: number };
export type Wind = WindWave[];

// Ce que toutes les saisons partagent : la fenêtre, le temps, le curseur, le vent et ce qui reste au sol.
export type Stage = {
  width: number;
  height: number;
  time: number;
  pointer: Point | null;
  wind: Wind;
  // Hauteur de la neige, colonne par colonne, en px.
  snow: number[];
  splashes: Splash[];
};

export const SEASON_IDS = ['winter', 'spring', 'summer', 'autumn', 'rain'] as const;
export type SeasonId = (typeof SEASON_IDS)[number];

// Une saison : comment ses particules naissent, bougent et se dessinent.
export interface Season<P> {
  // Nombre de particules pour une fenêtre de cette taille.
  count(width: number, height: number): number;
  // `fresh` : au premier affichage, la particule peut être n'importe où dans la fenêtre.
  spawn(stage: Stage, fresh: boolean): P;
  // Fait avancer la particule. Renvoie true si elle est sortie et doit être remplacée.
  update(particle: P, dt: number, stage: Stage): boolean;
  // La page a défilé de `dy` px : la particule se décale selon sa profondeur (parallaxe).
  // Ce qui sort de la fenêtre rentre par l'autre bord, sans déclencher d'atterrissage.
  scroll(particle: P, dy: number, stage: Stage): void;
  // Dessine toutes les particules d'un coup, puis ce qui n'appartient à aucune particule (neige au sol, éclaboussures).
  paint(ctx: CanvasRenderingContext2D, particles: readonly P[], stage: Stage): void;
  // Ce qui n'appartient à aucune particule : éclaboussures qui s'effacent.
  tick?(dt: number, stage: Stage): void;
}
