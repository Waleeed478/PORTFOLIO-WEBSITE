import { useEffect } from 'react';

/**
 * Pauses looping CSS animations (elements with `.motion-loop`) inside `ref`
 * while it is off-screen. Uses IntersectionObserver — no scroll listeners —
 * and writes a data attribute directly, so it never triggers a React render.
 */
export function usePauseOffscreen(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.offscreen = entry.isIntersecting ? 'false' : 'true';
      },
      { rootMargin: '15% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}
