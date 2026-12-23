import webp360 from '../../assets/images/optimized/subject-360.webp';
import webp480 from '../../assets/images/optimized/subject-480.webp';
import webp720 from '../../assets/images/optimized/subject-720.webp';
import webp960 from '../../assets/images/optimized/subject-960.webp';
import webp1280 from '../../assets/images/optimized/subject-1280.webp';
import png720 from '../../assets/images/optimized/subject-720.png';

/**
 * TO SWAP THE PHOTO: replace src/assets/images/Subject.png (a square-ish PNG
 * with a transparent background works best) and run `npm run build`. The sizes
 * below are generated from that one file; no code change is needed.
 */
const WEBP_SRCSET = `${webp360} 360w, ${webp480} 480w, ${webp720} 720w, ${webp960} 960w, ${webp1280} 1280w`;
// Keep in sync with the image preload in index.html, or the photo downloads twice.
const SIZES = '(min-width: 1024px) 66vh, 100vw';

/** The cutout, untouched. The colour grade and edge fades are CSS (.hero-portrait). */
export default function HeroPortrait({ alt }) {
  return (
    <picture className="hero-portrait">
      <source type="image/webp" srcSet={WEBP_SRCSET} sizes={SIZES} />
      <img src={png720} width={720} height={718} alt={alt} fetchPriority="high" loading="eager" draggable={false} />
    </picture>
  );
}
