// localStorage lève une exception quand le navigateur le bloque (navigation privée,
// cookies refusés) : le site doit rester utilisable, simplement sans mémoire.
export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Rien à faire : la préférence vaudra pour cette visite seulement.
  }
}
