import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Muted, looping preview that only plays while on screen.
 * - Nothing loads at page load: the poster is attached when the card comes
 *   within ~1 viewport, and preload="none" means no video bytes until play().
 * - IntersectionObservers (no scroll listeners) handle both.
 * - prefers-reduced-motion: never autoplays; the poster stays.
 */
export default function AutoplayVideo({ video, className = '' }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  // Attach the poster shortly before the card scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setNear(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '100% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Play while at least 35% visible; pause otherwise.
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, [reducedMotion]);

  return (
    <video
      ref={ref}
      className={className}
      width={video.width}
      height={video.height}
      poster={near ? video.poster : undefined}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
    >
      <source src={video.mp4} type="video/mp4" />
    </video>
  );
}
