import React, { useState } from 'react';
import { MediaAsset } from '../assets/media';

interface SiteImageProps {
  asset: MediaAsset;
  priority?: boolean;
  className?: string;
  aspectClass?: string;
  showCaption?: boolean;
}

/**
 * Resilient responsive image component enforcing explicit aspect ratios,
 * referrerPolicy="no-referrer", LCP prioritisation for heroes, and a styled
 * architectural fallback surface if any asset fails to load.
 */
export const SiteImage: React.FC<SiteImageProps> = ({
  asset,
  priority = false,
  className = '',
  aspectClass = 'aspect-[16/9]',
  showCaption = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#132438] ${aspectClass} ${className}`}>
      {!hasError ? (
        <img
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-start justify-end p-6 bg-gradient-to-br from-[#0B1626] to-[#132438] text-white"
          role="img"
          aria-label={asset.alt}
        >
          <span className="font-mono text-xs text-[#F5C542] mb-2">Manchester Electrical</span>
          <p className="text-sm text-slate-200 max-w-md">{asset.alt}</p>
        </div>
      )}
      {showCaption && asset.caption && (
        <figcaption className="mt-2 text-xs text-[#475569] leading-relaxed">
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
};
