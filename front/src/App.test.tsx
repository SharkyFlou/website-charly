import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App';
import { games } from './games/games';

const openPage = (path: string) => {
  window.history.replaceState(null, '', path);
  return render(<App />);
};
const pageTitle = () => screen.findByRole('heading', { level: 1 });

describe('pages', () => {
  it('affiche l’accueil avec toutes ses sections', async () => {
    openPage('/');
    expect(await pageTitle()).toHaveTextContent('Charly FLU');
    for (const name of ['Projets', 'Parcours', 'Compétences', 'Contact']) {
      expect(screen.getByRole('region', { name })).toBeInTheDocument();
    }
    expect(document.title).toBe('Portfolio de développeur | Charly FLU');
  });

  it.each([
    ['/hidden-games', 'Hidden Games'],
    ['/privacy', 'Confidentialité'],
    ['/hidden-games/inconnu', 'Jeu introuvable'],
    ['/nimporte/quoi', 'Page introuvable'],
  ])('%s a pour titre « %s »', async (path, title) => {
    openPage(path);
    expect(await pageTitle()).toHaveTextContent(title);
    expect(document.title).toBe(`${title} | Charly FLU`);
  });

  it('mène du pied de page à un jeu, puis en revient', async () => {
    const user = userEvent.setup();
    openPage('/');
    await user.click(screen.getByRole('link', { name: /Games/ }));
    await user.click(await screen.findByRole('link', { name: /Rock Paper Scissors War/ }));
    const frame = await screen.findByTitle<HTMLIFrameElement>('Rock Paper Scissors War');
    expect(frame.src).toContain(games[0].url);

    await user.click(screen.getByRole('link', { name: 'Retour aux jeux' }));
    expect(await screen.findByRole('heading', { name: 'Hidden Games' })).toBeInTheDocument();
  });
});

describe('langue et thème', () => {
  it('change la langue de la page et s’en souvient', async () => {
    openPage('/');
    await userEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(screen.getByRole('region', { name: 'Career' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('language')).toBe('en');
    expect(window.location.search).toBe('');
  });

  it('met à jour la langue d’un lien partagé, sans perdre l’ancre', async () => {
    openPage('/?language=fr#skills');
    await userEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(window.location.search).toBe('?language=en');
  });

  it('bascule entre thème clair et thème sombre', async () => {
    openPage('/');
    const toggle = screen.getByRole('button', { name: 'Mode sombre' });
    await userEvent.click(toggle);
    expect(document.body).toHaveClass('dark');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(toggle);
    expect(document.body).not.toHaveClass('dark');
  });
});

describe('navigation dans la page', () => {
  it('défile vers la section choisie dans le menu', async () => {
    const scrolled = vi.spyOn(Element.prototype, 'scrollIntoView').mockReturnValue();
    openPage('/');
    expect(scrolled).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('link', { name: 'Parcours' }));
    expect(scrolled.mock.contexts).toEqual([document.getElementById('career')]);
  });

  it('défile vers l’ancre d’un lien reçu', () => {
    const scrolled = vi.spyOn(Element.prototype, 'scrollIntoView').mockReturnValue();
    openPage('/#skills');
    expect(scrolled.mock.contexts).toEqual([document.getElementById('skills')]);
  });

  it('laisse le navigateur gérer la position avec Précédent et Suivant', async () => {
    const scrolled = vi.spyOn(Element.prototype, 'scrollIntoView').mockReturnValue();
    openPage('/');
    await userEvent.click(screen.getByRole('link', { name: 'Parcours' }));
    await userEvent.click(screen.getByRole('link', { name: 'Compétences' }));
    window.history.back();
    await waitFor(() => expect(window.location.hash).toBe('#career'));
    expect(scrolled).toHaveBeenCalledTimes(2);
  });

  it('ne remonte pas la page au chargement', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockReturnValue();
    openPage('/');
    expect(scrollTo).not.toHaveBeenCalled();
  });
});

describe('bandeau de consentement', () => {
  it('disparaît après un refus et se rouvre depuis le pied de page', async () => {
    const user = userEvent.setup();
    openPage('/');
    await user.click(screen.getByRole('button', { name: 'Refuser' }));
    expect(screen.queryByRole('button', { name: 'Accepter' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Gérer les cookies' }));
    await waitFor(() =>
      expect(screen.getByRole('region', { name: "Mesure d'audience" })).toHaveFocus()
    );
  });

  it('rappelle le choix sur la page de confidentialité', async () => {
    openPage('/privacy');
    expect(await screen.findByRole('status')).toHaveTextContent('refusé');
  });
});
