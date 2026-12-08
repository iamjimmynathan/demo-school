import React, { useState } from 'react';
import { NorthstarCrest } from './BrandMarks';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#542438] via-[#3F1929] to-[#25242A] p-6 text-center text-[#FAF7F1] ${className}`}
      >
        <NorthstarCrest className="w-12 h-12 mb-3 opacity-90" light />
        <p className="font-serif text-lg font-semibold tracking-wide text-[#FAF7F1]">
          {fallbackTitle || 'Northstar International Academy'}
        </p>
        <p className="mt-1 text-xs text-[#C5A46D] max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
