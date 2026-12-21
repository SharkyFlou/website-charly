import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import ProjectsList from './ProjectsList';
import { PROJECTS } from '../../data/projects';

vi.mock('./ProjectItem', () => ({
  default: ({ project }) => <li data-testid='project-item'>{project.id}</li>,
}));

describe('ProjectsList', () => {
  it('affiche tous les projets reçus', () => {
    const { getAllByTestId } = render(<ProjectsList projects={PROJECTS} />);

    expect(getAllByTestId('project-item')).toHaveLength(PROJECTS.length);
  });

  it('ne rend pas de ligne vide pour une page de 5 projets', () => {
    const { container } = render(<ProjectsList projects={PROJECTS.slice(0, 5)} />);

    expect(container.querySelectorAll('ul')).toHaveLength(2);
  });
});
