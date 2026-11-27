import React, {useState} from 'react';
import {Palmtree} from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export function MediaImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
  width,
  height,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E9E4D8] via-[#F3EFE7] to-[#DCE7EF] text-[#0B253A]/70 p-6 text-center ${className}`}
      >
        <Palmtree className="w-8 h-8 mb-2 text-[#0E4D7A]" strokeWidth={1.5} />
        <span className="text-xs font-medium max-w-[22ch] leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
