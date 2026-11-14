/**
 * Responsive <picture>: WebP srcset + a JPEG/PNG fallback. Lazy by default —
 * every image below the fold must use this (or loading="lazy" directly).
 *
 * @param {{ webp: [string, number][], fallback: string, width: number, height: number }} image
 */
export default function Picture({ image, alt, sizes, className = '', loading = 'lazy' }) {
  const srcSet = image.webp.map(([url, w]) => `${url} ${w}w`).join(', ');
  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img
        src={image.fallback}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={loading}
        decoding="async"
        draggable={false}
        className={className}
      />
    </picture>
  );
}
