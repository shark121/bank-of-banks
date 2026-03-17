'use client';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useCountUp(
  target: number,
  formatter: (n: number) => string,
  durationMs = 1200
): string {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? formatter(target) : formatter(0));
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (reduced) {
      setDisplay(formatter(target));
      return;
    }
    const start = performance.now();
    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      // ease-out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      setDisplay(formatter(Math.round(eased * target)));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, durationMs, reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  return display;
}
