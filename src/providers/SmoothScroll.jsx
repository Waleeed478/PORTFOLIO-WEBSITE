import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { loadWebFonts } from '../lib/fonts';
import { setLenis } from '../lib/lenisInstance';

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so there is exactly ONE
 * requestAnimationFrame loop for scroll + all scroll-linked animation.
 *
 * - Disabled entirely under prefers-reduced-motion (native scrolling).
 * - Touch devices keep native momentum scrolling (Lenis' default) — smoother
 *   and cheaper on phones than any JS emulation.
 * - No scroll/resize listeners are added here: Lenis and ScrollTrigger handle
 *   those internally with passive listeners + rAF batching.
 */
export default function SmoothScroll({ children }) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Re-measure trigger positions once web fonts have swapped in, so reveal
    // start points match the final layout.
    loadWebFonts().then(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
      autoRaf: false,
    });

    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    // Lenis already interpolates; GSAP's lag smoothing would double-correct.
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      setLenis(null);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return children;
}
