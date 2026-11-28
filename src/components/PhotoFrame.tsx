import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  eager?: boolean;
}

/**
 * Renders a personal photograph from public/images/ with lazy loading.
 * If the file has not been uploaded yet, displays an attractive romantic placeholder
 * instead of a broken image icon.
 */
export const PhotoFrame: React.FC<PhotoFrameProps> = ({
  src,
  alt,
  label,
  className = '',
  eager = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F8C8DC]/35 via-[#DCC6F5]/30 to-[#E8C88F]/35 text-center p-4 ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_25%,#FFF9F5,transparent_55%)]" />
        <div className="relative z-10 flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#30203F]/75 border border-[#E8C88F]/50 shadow-lg">
            <Heart className="h-5 w-5 text-[#F8C8DC] fill-[#EFA8C8]" />
          </div>
          <span className="font-display text-sm font-semibold tracking-wide text-[#30203F]">
            {label || 'Our Special Memory'}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#30203F]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#30203F]/80">
            <Sparkles className="h-3 w-3 text-[#30203F]/70" />
            {src.replace('/images/', '')}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#30203F]/20 ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#F8C8DC]/20 via-[#DCC6F5]/20 to-[#E8C88F]/20" />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
