import { useCallback, useState } from 'react';
import { Maximize2, Play } from 'lucide-react';
import CollageCard from '../ui/CollageCard';
import Picture from '../ui/Picture';
import AutoplayVideo from '../ui/AutoplayVideo';
import MediaLightbox from '../ui/MediaLightbox';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { PROOF_MEDIA } from './proofMedia';

/**
 * One demo in Featured work. The media area is a button that opens the full-size
 * lightbox; every card carries a "Demo build" badge and footer label.
 */
export default function DemoCard({ demo, cardSizes, className = '' }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const reducedMotion = usePrefersReducedMotion();
  const media = PROOF_MEDIA[demo.media];
  const isVideo = demo.kind === 'video';

  return (
    <CollageCard className={className}>
      <button
        type="button"
        className="collage-media"
        aria-haspopup="dialog"
        aria-label={`Open full size: ${demo.title}`}
        onClick={() => setOpen(true)}
      >
        {isVideo ? (
          <AutoplayVideo video={media} className="block aspect-[4/5] size-full object-cover object-[50%_30%]" />
        ) : (
          <Picture
            image={media}
            alt={media.alt}
            sizes={cardSizes}
            className={`block w-full ${media.cardClass}`}
          />
        )}
        <span className="demo-badge">Demo build</span>
        <span aria-hidden="true" className="collage-media__hint">
          {isVideo && reducedMotion ? <Play className="size-4" /> : <Maximize2 className="size-4" />}
        </span>
      </button>

      <div className="collage-card__body">
        <h3 className="text-h3">{demo.title}</h3>
        <p className="mt-3 text-fog-400">{demo.description}</p>
        <p className="mt-4 text-small text-fog-500">{demo.meta}</p>
      </div>

      <MediaLightbox open={open} onClose={close} label={demo.title}>
        {isVideo ? (
          <video
            className="lightbox__media"
            width={media.width}
            height={media.height}
            poster={media.poster}
            controls
            playsInline
            muted
            autoPlay={!reducedMotion}
            loop
          >
            <source src={media.mp4} type="video/mp4" />
          </video>
        ) : (
          <Picture image={media} alt={media.alt} sizes="90vw" loading="eager" className="lightbox__media" />
        )}
      </MediaLightbox>
    </CollageCard>
  );
}
