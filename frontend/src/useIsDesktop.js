import { useEffect, useState } from 'react';

const desktop = window.matchMedia('(min-width: 1024px)');

// True on wide screens. Updates when the window size changes.
export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(desktop.matches);

  useEffect(() => {
    const update = () => setIsDesktop(desktop.matches);
    desktop.addEventListener('change', update);
    return () => desktop.removeEventListener('change', update);
  }, []);

  return isDesktop;
}
