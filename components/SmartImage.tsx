'use client';

import Image from 'next/image';
import { useState } from 'react';
import manifest from '../data/image-manifest.json';

type ImageMeta = { src: string; width: number; height: number; blur?: string };

const images = manifest as Record<string, ImageMeta>;

/** Optimized file, size and blur preview for a picture listed in data/images.ts. */
export function getImageMeta(src: string): ImageMeta | undefined {
  return images[src];
}

export interface SmartImageProps {
  /** Use a key from data/images.ts, e.g. IMAGES.logo */
  src: string;
  alt: string;
  className?: string;
  /** Rendered width hint, so phones download a phone-sized file. */
  sizes?: string;
  /** Set only for the picture visible when the page opens. */
  priority?: boolean;
  /** Shown if the main picture cannot be loaded. */
  fallback?: string;
}

export function SmartImage({
  src,
  alt,
  className,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  fallback,
}: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc === src;
  const current = failed && fallback ? fallback : src;
  const meta = images[current];
  const handleError = () => setFailedSrc(src);

  if (!meta) {
    // Not in the manifest yet (run `npm run images`): still show the original.
    return <img src={current} alt={alt} className={className} loading={priority ? 'eager' : 'lazy'} decoding="async" onError={failed ? undefined : handleError} />;
  }

  return (
    <Image
      src={meta.src}
      alt={alt}
      width={meta.width}
      height={meta.height}
      sizes={sizes}
      priority={priority}
      quality={80}
      placeholder={meta.blur ? 'blur' : 'empty'}
      blurDataURL={meta.blur}
      className={className}
      onError={failed ? undefined : handleError}
    />
  );
}
