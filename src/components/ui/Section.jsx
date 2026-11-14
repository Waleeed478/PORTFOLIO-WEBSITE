import { useRef } from 'react';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { usePauseOffscreen } from '../../hooks/usePauseOffscreen';

/**
 * Shared shell for every section below the hero: anchor id, gradient divider,
 * off-screen animation pausing, and the queued scroll reveal for any
 * `[data-reveal]` descendants.
 */
export default function Section({ id, labelledBy, className = '', divider = true, children }) {
  const ref = useRef(null);
  usePauseOffscreen(ref);
  useSectionReveal(ref);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={`relative isolate overflow-clip ${className}`}
    >
      {divider && <div aria-hidden="true" className="divider-ember absolute inset-x-0 top-0" />}
      {children}
    </section>
  );
}
