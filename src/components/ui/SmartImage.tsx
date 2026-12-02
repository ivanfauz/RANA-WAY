import React from 'react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  eager?: boolean; // true = loading="eager" (above the fold / LCP)
  ratio?: string; // e.g. "4/3" — reserves space to avoid CLS
  className?: string;
}

// WebP variants are generated next to originals by scripts/optimize-images.mjs
// e.g. "Foto.jpg" → "Foto.jpg.webp". This component serves the WebP via
// <picture> with the original as fallback.
const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  eager = false,
  ratio,
  className = '',
  ...rest
}) => {
  const style = ratio ? { aspectRatio: ratio.replace('/', ' / ') } : undefined;

  // Only local bundled assets get a WebP sibling; skip for data URIs / external URLs
  const isBundled = !src.startsWith('data:') && !src.startsWith('http');
  const webpSrc = isBundled ? `${src}.webp` : null;

  const img = (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      style={style}
      className={className}
      {...rest}
    />
  );

  if (!webpSrc) return img;

  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      {img}
    </picture>
  );
};

export default SmartImage;
