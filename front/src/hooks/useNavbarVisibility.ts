import { useEffect, useState } from 'react';

const TOP_ZONE_PX = 10;

// La barre se cache quand on descend, et revient dès qu'on remonte.
export function useNavbarVisibility() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let previous = window.scrollY;

    const handleScroll = () => {
      const current = window.scrollY;
      setIsVisible(previous > current || current < TOP_ZONE_PX);
      previous = current;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return isVisible;
}
