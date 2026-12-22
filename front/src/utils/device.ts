// Appareil modeste : peu de cœurs ou peu de mémoire. Un navigateur qui ne donne pas ces indices
// (Safari, par exemple, ne donne pas la mémoire) est considéré comme capable.
const LOW_CORES = 4;
const LOW_MEMORY_GB = 4;

export const isLowEndDevice = (nav: Navigator = window.navigator): boolean => {
  const memory = (nav as Navigator & { deviceMemory?: number }).deviceMemory;
  return nav.hardwareConcurrency <= LOW_CORES || (memory !== undefined && memory <= LOW_MEMORY_GB);
};

// Sur un appareil modeste, l'effet, quand on l'active, garde moitié moins de particules.
export const LOW_END_DENSITY = 0.5;
