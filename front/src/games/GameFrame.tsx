import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import './GameFrame.css';

const SETTINGS_MESSAGE = 'rps:settings';
const HEIGHT_MESSAGE = 'rps:height';
const MAX_HEIGHT_PX = 3000;

type Props = { url: string; title: string };

function GameFrame({ url, title }: Props) {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [height, setHeight] = useState<number>();
  const origin = new URL(url).origin;

  // L'adresse est figée au premier rendu : la changer rechargerait la partie en cours.
  const [src] = useState(() => {
    const initial = new URL(url);
    initial.searchParams.set('language', language);
    initial.searchParams.set('theme', theme);
    return initial.toString();
  });

  useEffect(() => {
    if (!isLoaded) return;
    const settings = { type: SETTINGS_MESSAGE, language, theme };
    frameRef.current?.contentWindow?.postMessage(settings, origin);
  }, [isLoaded, language, theme, origin]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== frameRef.current?.contentWindow) return;
      const { type, height: announced } = event.data ?? {};
      if (type === HEIGHT_MESSAGE && Number.isFinite(announced)) {
        setHeight(Math.min(announced, MAX_HEIGHT_PX));
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [origin]);

  return (
    <iframe
      ref={frameRef}
      className='game-frame'
      src={src}
      title={title}
      height={height}
      onLoad={() => setIsLoaded(true)}
    />
  );
}

export default GameFrame;
