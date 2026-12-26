/**
 * Renders a content image from src/content/assets.ts with intrinsic dimensions,
 * alt text and an explicit loading strategy.
 */
export function ContentImage({ image, className = '', loading = 'lazy', fetchpriority, sizes }) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={loading}
      {...(fetchpriority ? { fetchpriority } : {})}
      decoding="async"
      sizes={sizes}
      className={className}
    />
  );
}
