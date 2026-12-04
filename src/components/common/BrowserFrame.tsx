import React from 'react';
import { getAssetUrl } from '../../utils/asset';

interface BrowserFrameProps {
  url: string;
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
  priority?: boolean;
  objectPosition?: string;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  url,
  src,
  alt,
  className = '',
  aspect = 'aspect-[16/10]',
  priority = false,
  objectPosition = 'object-top',
}) => {
  return (
    <div className={`frame ${className}`}>
      <div className="frame-bar">
        <span />
        <span />
        <span />
        <p className="ml-3 truncate rounded-md bg-white/5 px-3 py-0.5 font-mono text-[10px] tracking-wide text-bone/50">
          {url}
        </p>
      </div>
      <div className={`relative overflow-hidden bg-ink-2 ${aspect}`}>
        <img
          src={getAssetUrl(src)}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${objectPosition}`}
        />
      </div>
    </div>
  );
};
