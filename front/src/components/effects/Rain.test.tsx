import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeCanvasContext } from '../../test/canvas';
import Rain from './Rain';

describe('Rain', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeCanvasContext());
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 1);
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
  });

  it('affiche la saison du moment sur le canvas, et la coupe sur demande', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const { container } = render(<Rain />);
    const button = screen.getByRole('button', { name: 'Animation de saison' });

    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelector('canvas')).toBeNull();

    act(() => vi.advanceTimersByTime(2000));
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('canvas')).not.toBeNull();

    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelector('canvas')).toBeNull();
    vi.useRealTimers();
  });
});
