import React from 'react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  eager?: boolean; // true = loading="eager" (above the fold / LCP)
  ratio?: string; // e.g. "4/3" — reserves space to avoid CLS
  /** Intrinsic size for width/height attributes (prevents CLS) */
  width?: number;
  height?: number;
  className?: string;
}

// WebP variants are generated next to originals by scripts/optimize-images.mjs
// e.g. "Foto.jpg" → "Foto.jpg.webp" at widths [400, 800, 1600].
// This component serves responsive WebP via <picture> with the original as fallback.
const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  eager = false,
  ratio,
  width,
  height,
  className = '',
  ...rest
}) => {
  const style = ratio ? { aspectRatio: ratio.replace('/', ' / ') } : undefined;

  // Only local bundled assets get a WebP sibling; skip for data URIs / external URLs
  const isBundled = !src.startsWith('data:') && !src.startsWith('http');
  const webpSrc = isBundled ? `${src}.webp` : null;

  // Responsive srcset from generated variants (400 / 800 / 1600 wide)
  const srcSet = isBundled
    ? [400, 800, 1600].map(w => `${src}-${w}.webp ${w}w`).join(', ')
    : undefined;

  const img = (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      width={width}
      height={height}
      style={style}
      className={className}
      {...rest}
    />
  );

  if (!webpSrc) return img;

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={srcSet}
        sizes={width ? `${width}px` : '(max-width: 640px) 100vw, 50vw'}
      />
      {img}
    </picture>
  );
};

export default SmartImage;
