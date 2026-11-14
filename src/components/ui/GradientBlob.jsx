/**
 * Slow-drifting orange gradient blob. Pure CSS: a radial-gradient (no blur
 * filter needed) animated with transform only, so it runs on the compositor.
 * Pauses automatically when its section is off-screen (`.motion-loop`).
 */
export default function GradientBlob({ className = '', duration = 32, delay = 0 }) {
  return (
    <div
      aria-hidden="true"
      className={`blob motion-loop ${className}`}
      style={{ '--blob-duration': `${duration}s`, '--blob-delay': `${delay}s` }}
    />
  );
}
