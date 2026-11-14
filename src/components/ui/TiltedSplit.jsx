/** Static two-tone background split behind the collage sections. */
export default function TiltedSplit({ mirror = false }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={`tilted-split ${mirror ? 'tilted-split--mirror' : ''}`} />
    </div>
  );
}
