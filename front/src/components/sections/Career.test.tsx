import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { CAREER_ENTRIES } from '../../data/career';
import Career from './Career';

const RECENT_COUNT = CAREER_ENTRIES.filter((entry) => !entry.isOld).length;

describe('Career', () => {
  it('cache les anciennes étapes jusqu’au clic sur « Voir plus »', async () => {
    render(<Career />);
    expect(screen.getAllByRole('listitem')).toHaveLength(RECENT_COUNT);

    await userEvent.click(screen.getByRole('button', { name: 'Voir plus de parcours' }));
    expect(screen.getAllByRole('listitem')).toHaveLength(CAREER_ENTRIES.length);

    await userEvent.click(screen.getByRole('button', { name: 'Voir moins de parcours' }));
    expect(screen.getAllByRole('listitem')).toHaveLength(RECENT_COUNT);
  });

  it('place les liens dans la phrase et affiche les années', () => {
    render(<Career />);
    const [current] = screen.getAllByRole('listitem');
    expect(current).toHaveTextContent('en alternance chez EID, une entreprise');
    expect(current).toHaveTextContent("2024-aujourd'hui");
    expect(screen.getByRole('link', { name: 'EID' })).toHaveAttribute(
      'href',
      'https://www.e-i.com/fr/index.html'
    );
  });
});
