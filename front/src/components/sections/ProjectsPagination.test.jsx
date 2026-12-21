import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import ProjectsPagination from './ProjectsPagination';

describe('ProjectsPagination', () => {
  it('appelle onChange avec le numéro de la page cliquée, compté à partir de 0', () => {
    const onChange = vi.fn();
    const { getByText } = render(
      <ProjectsPagination page={0} pageCount={3} onChange={onChange} />
    );

    fireEvent.click(getByText('3'));

    expect(onChange).toHaveBeenCalledWith(2);
  });

  it('marque la page courante', () => {
    const { getByText } = render(
      <ProjectsPagination page={1} pageCount={3} onChange={() => {}} />
    );

    expect(getByText('2')).toHaveAttribute('aria-current', 'page');
  });

  it('désactive la flèche précédente sur la première page et la suivante sur la dernière', () => {
    const { container, rerender } = render(
      <ProjectsPagination page={0} pageCount={2} onChange={() => {}} />
    );
    const buttons = () => container.querySelectorAll('button');

    expect(buttons()[0]).toBeDisabled();
    expect(buttons()[buttons().length - 1]).not.toBeDisabled();

    rerender(<ProjectsPagination page={1} pageCount={2} onChange={() => {}} />);

    expect(buttons()[0]).not.toBeDisabled();
    expect(buttons()[buttons().length - 1]).toBeDisabled();
  });
});
