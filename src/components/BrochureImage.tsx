import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface BrochureImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
}

export function BrochureImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
  fit = 'cover',
}: BrochureImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const isContain = fit === 'contain';

  return (
    <figure
      className={`flex flex-col overflow-hidden rounded-2xl border border-[#DADCE0] ${
        isContain ? 'bg-white' : 'bg-[#F8F9FA]'
      } ${className}`}
    >
      <div
        className={`relative w-full flex-1 overflow-hidden ${
          isContain ? 'flex items-center justify-center bg-white p-3' : 'bg-[#F1F3F4]'
        } ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full transition-transform duration-500 ease-out ${
              isContain ? 'object-contain' : 'object-cover'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#E8F0FE] via-[#F8F9FA] to-[#E6F4EA] p-6 text-center">
            <ImageIcon className="h-7 w-7 text-[#5F6368]" aria-hidden="true" />
            <p className="max-w-xs text-sm font-medium text-[#202124]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="shrink-0 border-t border-[#E8EAED] bg-white px-4 py-2.5 text-xs leading-relaxed text-[#5F6368]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
