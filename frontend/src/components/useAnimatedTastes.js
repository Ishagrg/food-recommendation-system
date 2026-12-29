import { useEffect, useRef, useState } from 'react';
import { TASTES } from '../tastes.js';

const DURATION = 350; // milliseconds

// Returns taste scores that glide from their old values to the new ones.
export function useAnimatedTastes(target) {
  const [shown, setShown] = useState(target);
  const shownRef = useRef(target);

  const { spicy, sweet, salty, sour } = target;

  useEffect(() => {
    const from = shownRef.current;
    const to = { spicy, sweet, salty, sour };
    const start = performance.now();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;

    function step(now) {
      const progress = reduceMotion ? 1 : Math.min(Math.max(now - start, 0) / DURATION, 1);
      const eased = 1 - (1 - progress) ** 3; // fast at first, then slows down
      const next = {};
      for (const { key } of TASTES) {
        next[key] = from[key] + (to[key] - from[key]) * eased;
      }
      shownRef.current = next;
      setShown(next);
      if (progress < 1) frame = requestAnimationFrame(step);
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spicy, sweet, salty, sour]);

  return shown;
}
