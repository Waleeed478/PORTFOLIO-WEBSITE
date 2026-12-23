import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';

/** Start states. Every variant ends at opacity 1 / no offset. */
const VARIANTS = {
  up: { opacity: 0, y: 56 },
  fade: { opacity: 0 },
  scale: { opacity: 0, y: 28, scale: 0.88 },
};
/** Items side by side start this much later than the one to their left (% of viewport). */
const STAGGER = 4;
const MAX_STAGGER = 12;

/**
 * Ties every `[data-reveal]` element inside `scope` to the scroll position: it
 * fades and rises as it travels up from the bottom edge of the screen, and
 * follows the scroll in both directions.
 *
 * - Each element has its own trigger, so tall sections reveal gradually.
 * - `clamp()` lets items near the end of the page always finish.
 * - Uses opacity (not visibility) so hidden items stay keyboard-focusable.
 * - With prefers-reduced-motion, nothing is hidden and nothing animates.
 *
 * Add `data-reveal="scale"` or `"fade"` to pick a variant (default: "up").
 */
export function useSectionReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = scope.current?.querySelectorAll('[data-reveal]') ?? [];
        // Measure everything first, then animate, to avoid layout thrashing.
        const tops = Array.from(items, (el) => Math.round(el.getBoundingClientRect().top));
        let column = 0;
        items.forEach((el, i) => {
          column = i > 0 && tops[i] === tops[i - 1] ? column + 1 : 0;
          const shift = Math.min(column * STAGGER, MAX_STAGGER);
          const from = VARIANTS[el.dataset.reveal] ?? VARIANTS.up;
          const tween = gsap.fromTo(el, from, { opacity: 1, y: 0, scale: 1, ease: 'power1.out', paused: true });
          ScrollTrigger.create({
            trigger: el,
            animation: tween,
            start: `clamp(top ${100 - shift}%)`,
            end: `clamp(top ${76 - shift}%)`,
            scrub: 0.4,
          });
        });
      });

      return () => mm.revert();
    },
    { scope },
  );
}
