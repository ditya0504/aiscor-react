import { useEffect, useRef, useState } from 'react';

// Returns how many cards are visible for the current viewport width.
export function useVisibleCount(desktop = 3, tablet = 2, mobile = 1) {
  const calc = () => {
    if (typeof window === 'undefined') return desktop;
    if (window.innerWidth < 640) return mobile;
    if (window.innerWidth < 1024) return tablet;
    return desktop;
  };
  const [count, setCount] = useState(calc);
  useEffect(() => {
    const onResize = () => setCount(calc());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return count;
}

// Looping carousel index with optional autoplay.
export function useCarousel(total, visible, autoplayMs = 0) {
  const max = Math.max(total - visible, 0);
  const [index, setIndex] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (index > max) setIndex(max);
  }, [max, index]);

  const next = () => setIndex((i) => (i >= max ? 0 : i + 1));
  const prev = () => setIndex((i) => (i <= 0 ? max : i - 1));

  useEffect(() => {
    if (!autoplayMs || max === 0) return undefined;
    const id = setInterval(() => {
      if (!paused.current) setIndex((i) => (i >= max ? 0 : i + 1));
    }, autoplayMs);
    return () => clearInterval(id);
  }, [autoplayMs, max]);

  return {
    index,
    max,
    next,
    prev,
    goTo: setIndex,
    pause: () => (paused.current = true),
    resume: () => (paused.current = false),
  };
}
