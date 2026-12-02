import React from 'react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  eager?: boolean; // true = loading="eager" (above the fold / LCP)
  ratio?: string; // e.g. "4/3" — reserves space to avoid CLS
  className?: string;
}

/**
 * Performance-safe image: lazy by default, async decode, aspect-ratio box
 * to prevent layout shift. Use eager only for above-the-fold hero images.
 */
const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  eager = false,
  ratio,
  className = '',
  ...rest
}) => {
  const style = ratio ? { aspectRatio: ratio.replace('/', ' / ') } : undefined;
  return (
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
};

export default SmartImage;
