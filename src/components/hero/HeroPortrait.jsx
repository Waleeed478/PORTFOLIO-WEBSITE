import { useState } from 'react';
import webp360 from '../../assets/images/optimized/subject-360.webp';
import webp480 from '../../assets/images/optimized/subject-480.webp';
import webp720 from '../../assets/images/optimized/subject-720.webp';
import webp960 from '../../assets/images/optimized/subject-960.webp';
import webp1280 from '../../assets/images/optimized/subject-1280.webp';
import png720 from '../../assets/images/optimized/subject-720.png';

// Keep in sync with the <link rel="preload"> in index.html.
const WEBP_SRCSET = `${webp360} 360w, ${webp480} 480w, ${webp720} 720w, ${webp960} 960w, ${webp1280} 1280w`;
const SIZES = '(min-width: 1024px) 43vh, 24vh';

/**
 * The cutout, untouched. All treatment is CSS, in three layers so no effect
 * clips another:
 *   .hero-portrait        drop-shadow (unmasked, so the shadow is never cut off)
 *   .hero-portrait__fade  bottom fade mask + isolated blend group
 *     <img>               the photo
 *     .hero-portrait__tint  soft-light orange, masked to the figure's alpha.
 *                         The mask is the image's `currentSrc` — the exact file
 *                         the browser already chose from srcset.
 */
export default function HeroPortrait({ alt }) {
  const [maskSrc, setMaskSrc] = useState(null);

  return (
    <div className="hero-portrait relative h-full w-fit">
      <div className="hero-portrait__fade relative h-full w-fit">
        <picture>
          <source type="image/webp" srcSet={WEBP_SRCSET} sizes={SIZES} />
          <img
            src={png720}
            width={1401}
            height={3032}
            alt={alt}
            fetchPriority="high"
            loading="eager"
            draggable={false}
            onLoad={(e) => setMaskSrc(e.currentTarget.currentSrc || e.currentTarget.src)}
            className="relative block h-full w-auto max-w-none select-none"
          />
        </picture>
        <div
          aria-hidden="true"
          className="hero-portrait__tint"
          data-ready={maskSrc ? 'true' : 'false'}
          style={maskSrc ? { '--tint-mask': `url("${maskSrc}")` } : undefined}
        />
      </div>
    </div>
  );
}
