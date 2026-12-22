import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import Navbar from './Navbar';

const renderNavbar = () =>
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

const menuButton = () => screen.getByRole('button', { name: 'Menu' });

describe('Navbar', () => {
  it('ouvre et ferme le menu mobile', async () => {
    renderNavbar();
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('ferme le menu avec Échap et rend le focus au bouton', async () => {
    renderNavbar();
    await userEvent.click(menuButton());
    await userEvent.tab();
    await userEvent.keyboard('{Escape}');
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton()).toHaveFocus();
  });

  it('ferme le menu quand on choisit une section', async () => {
    renderNavbar();
    await userEvent.click(menuButton());
    await userEvent.click(screen.getByRole('link', { name: 'Parcours' }));
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('se cache en descendant et revient en remontant', () => {
    renderNavbar();
    const scrollTo = (y: number) =>
      act(() => {
        Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
        window.dispatchEvent(new Event('scroll'));
      });
    scrollTo(500);
    expect(screen.getByRole('banner')).toHaveClass('hidden');
    scrollTo(400);
    expect(screen.getByRole('banner')).not.toHaveClass('hidden');
    scrollTo(0);
  });
});
