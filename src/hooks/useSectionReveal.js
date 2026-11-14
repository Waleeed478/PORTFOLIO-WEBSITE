import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { enqueueReveal } from '../lib/revealQueue';

/** Start states. Every variant ends at opacity 1 / no offset. */
const VARIANTS = {
  up: { opacity: 0, y: 28 },
  fade: { opacity: 0 },
  scale: { opacity: 0, y: 16, scale: 0.9 },
};
const STAGGER = 0.08;

/**
 * Fade/slide-in for every `[data-reveal]` element inside `scope`, in DOM order.
 *
 * - Plays ONCE (no reverse/scrub), through the shared reveal queue so it never
 *   overlaps another section's reveal.
 * - Uses opacity (not visibility) so hidden items stay keyboard-focusable.
 * - With prefers-reduced-motion, nothing is hidden and nothing animates.
 * - Initial state is applied in a layout effect → no flash before paint.
 *
 * Add `data-reveal="scale"` or `"fade"` to pick a variant (default: "up").
 */
export function useSectionReveal(scope, { start = 'top 72%' } = {}) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const root = scope.current;
        const items = root ? root.querySelectorAll('[data-reveal]') : [];
        if (!items.length) return;

        const tl = gsap.timeline({ paused: true });
        items.forEach((el, i) => {
          const from = VARIANTS[el.dataset.reveal] ?? VARIANTS.up;
          tl.fromTo(el, from, { opacity: 1, y: 0, scale: 1 }, i * STAGGER);
        });

        let cancel;
        const st = ScrollTrigger.create({
          trigger: root,
          start,
          once: true,
          onEnter: () => {
            cancel = enqueueReveal(tl, root);
          },
        });

        return () => {
          cancel?.();
          st.kill();
        };
      });

      return () => mm.revert();
    },
    { scope },
  );
}
