import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '../i18n';
import GameFrame from './GameFrame';

const ORIGIN = 'https://jeux.test';

const renderFrame = () => {
  render(
    <MemoryRouter>
      <GameFrame url={`${ORIGIN}/RPS/`} title='Mon jeu' />
    </MemoryRouter>
  );
  return screen.getByTitle<HTMLIFrameElement>('Mon jeu');
};

const receive = (data: unknown, origin: string, source: Window | null) =>
  act(() => {
    window.dispatchEvent(new MessageEvent('message', { data, origin, source }));
  });

describe('GameFrame', () => {
  let frame: HTMLIFrameElement;
  beforeEach(() => {
    frame = renderFrame();
  });

  it('ouvre le jeu dans la langue et le thème du site', () => {
    expect(frame.src).toBe(`${ORIGIN}/RPS/?language=fr&theme=light`);
  });

  it('transmet un changement de langue sans recharger la partie', async () => {
    const initialSrc = frame.src;
    const postMessage = vi.spyOn(frame.contentWindow!, 'postMessage').mockReturnValue();
    fireEvent.load(frame);
    await act(() => i18n.changeLanguage('en'));

    expect(postMessage).toHaveBeenLastCalledWith(
      { type: 'rps:settings', language: 'en', theme: 'light' },
      ORIGIN
    );
    expect(frame.src).toBe(initialSrc);
  });

  it('prend la hauteur annoncée par le jeu, dans une limite raisonnable', () => {
    receive({ type: 'rps:height', height: 640 }, ORIGIN, frame.contentWindow);
    expect(frame.height).toBe('640');
    receive({ type: 'rps:height', height: 1e9 }, ORIGIN, frame.contentWindow);
    expect(frame.height).toBe('3000');
  });

  it('ignore les messages d’un autre site, d’une autre fenêtre ou mal formés', () => {
    const height = { type: 'rps:height', height: 640 };
    receive(height, 'https://pirate.test', frame.contentWindow);
    receive(height, ORIGIN, window);
    receive({ type: 'autre', height: 640 }, ORIGIN, frame.contentWindow);
    receive({ type: 'rps:height', height: 'grand' }, ORIGIN, frame.contentWindow);
    receive(null, ORIGIN, frame.contentWindow);
    expect(frame).not.toHaveAttribute('height');
  });
});
