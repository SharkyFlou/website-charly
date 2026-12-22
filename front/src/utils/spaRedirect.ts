// GitHub Pages sert 404.html pour toute URL autre que "/". Cette page redirige vers
// "/?/chemin&parametres" ; on restaure ici l'URL d'origine avant que le routeur ne démarre.
// Voir https://github.com/rafgraph/spa-github-pages
export function decodeSpaRedirect(search: string): string | null {
  if (search[1] !== '/') return null;
  return (
    search
      .slice(1)
      .split('&')
      .map((part) => part.replace(/~and~/g, '&'))
      .join('?')
      // "//exemple.com" désignerait un autre site, et ferait échouer replaceState.
      .replace(/^\/+/, '/')
  );
}

export function restoreSpaUrl() {
  const { pathname, search, hash } = window.location;
  const decoded = decodeSpaRedirect(search);
  if (decoded) {
    window.history.replaceState(null, '', pathname.slice(0, -1) + decoded + hash);
  }
}
