import { useState } from 'react';
import { Home } from 'lucide-react';
import { buildPexelsSrcSet } from '../lib/propertyUtils';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  widths?: number[];
  priority?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  className = '',
  sizes = '(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw',
  widths = [640, 1024, 1600],
  priority = false,
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EEF4F9] text-[#1F5A96]/60 ${className}`}
      >
        <Home className="h-8 w-8 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#12233D]/70 px-4 text-center line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={buildPexelsSrcSet(src, widths)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
