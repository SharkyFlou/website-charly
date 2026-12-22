import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Tabs from './Tabs';

const TABS = ['Un', 'Deux', 'Trois'].map((label) => ({
  id: label,
  label,
  content: <p>{`Contenu ${label}`}</p>,
}));

describe('Tabs', () => {
  it('montre le contenu de l’onglet cliqué, et lui seul', async () => {
    render(<Tabs label='Test' tabs={TABS} />);
    expect(screen.getByText('Contenu Un')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('tab', { name: 'Deux' }));
    expect(screen.getByRole('tabpanel', { name: 'Deux' })).toHaveTextContent('Contenu Deux');
    expect(screen.queryByText('Contenu Un')).not.toBeInTheDocument();
  });

  it('se parcourt entièrement au clavier', async () => {
    const user = userEvent.setup();
    render(<Tabs label='Test' tabs={TABS} />);

    await user.tab();
    const expectActive = (name: string) => {
      const tab = screen.getByRole('tab', { name });
      expect(tab).toHaveFocus();
      expect(tab).toHaveAttribute('aria-selected', 'true');
    };
    expectActive('Un');
    await user.keyboard('{ArrowRight}');
    expectActive('Deux');
    await user.keyboard('{End}');
    expectActive('Trois');
    await user.keyboard('{ArrowRight}');
    expectActive('Un');
    await user.keyboard('{ArrowLeft}');
    expectActive('Trois');
    await user.keyboard('{Home}');
    expectActive('Un');
  });
});
