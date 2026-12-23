import { useRef } from 'react';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { usePauseOffscreen } from '../../hooks/usePauseOffscreen';

/**
 * Shared shell for every section below the hero: anchor id, spacing, off-screen
 * animation pausing, and the scroll reveal for any `[data-reveal]` descendants.
 *
 * Deliberately has no background, divider or clipping of its own: the glow
 * behind one section spills into the next, so the page reads as one surface.
 */
export default function Section({ id, labelledBy, className = 'py-section', children }) {
  const ref = useRef(null);
  usePauseOffscreen(ref);
  useSectionReveal(ref);

  return (
    <section ref={ref} id={id} aria-labelledby={labelledBy} className={`relative ${className}`}>
      {children}
    </section>
  );
}
