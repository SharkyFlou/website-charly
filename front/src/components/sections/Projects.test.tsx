import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../../data/projects';
import { PROJECTS_PER_PAGE } from '../../hooks/useFilteredProjects';
import Projects from './Projects';

const titles = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
const button = (name: string) => screen.getByRole('button', { name });

describe('Projects', () => {
  it('montre les projets récents par défaut, sans pagination', () => {
    render(<Projects />);
    expect(titles()).toHaveLength(5);
    expect(button('Projets récents')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });

  it('parcourt tous les projets page par page, sans en oublier ni en répéter', async () => {
    const user = userEvent.setup();
    render(<Projects />);
    await user.click(button('Tous les projets'));

    const seen = titles();
    expect(button('Page précédente')).toBeDisabled();
    while (!(button('Page suivante') as HTMLButtonElement).disabled) {
      await user.click(button('Page suivante'));
      seen.push(...titles());
    }

    expect(seen).toHaveLength(PROJECTS.length);
    expect(new Set(seen).size).toBe(PROJECTS.length);
  });

  it('revient en arrière avec la flèche précédente et saute à une page par son numéro', async () => {
    const user = userEvent.setup();
    render(<Projects />);
    await user.click(button('Tous les projets'));
    const firstPage = titles();

    await user.click(button('Page 2'));
    expect(titles()).not.toEqual(firstPage);
    expect(button('Page 2')).toHaveAttribute('aria-current', 'page');

    await user.click(button('Page précédente'));
    expect(titles()).toEqual(firstPage);
  });

  it('repart de la première page quand on change de filtre', async () => {
    const user = userEvent.setup();
    render(<Projects />);
    await user.click(button('Tous les projets'));
    await user.click(button('Page 2'));
    await user.click(button('Meilleurs projets'));
    await user.click(button('Tous les projets'));
    expect(button('Page 1')).toHaveAttribute('aria-current', 'page');
  });

  it('dispose une page en une ligne de 2 puis une ligne de 3', () => {
    const { container } = render(<Projects />);
    const rows = [...container.querySelectorAll<HTMLElement>('.projects_items')];
    expect(rows.map((row) => within(row).getAllByRole('listitem').length)).toEqual([2, 3]);
    expect(PROJECTS_PER_PAGE).toBe(5);
  });

  it('ouvre le dépôt du projet, et ne propose pas de lien sans dépôt public', async () => {
    const user = userEvent.setup();
    render(<Projects />);
    await user.click(button('Meilleurs projets'));

    const links = screen.getAllByRole('link', { name: /sur GitHub/ });
    const withRepo = PROJECTS.find((project) => project.id === 'hexavore');
    expect(links.map((link) => link.getAttribute('href'))).toContain(withRepo?.path);
    expect(screen.queryByRole('link', { name: /IAstucieux/ })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'IAstucieux' })).toBeInTheDocument();
  });
});
