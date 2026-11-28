import { useState, type ImgHTMLAttributes } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle = 'Olive Garden Restaurant',
  className = '',
  ...rest
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#F8F5ED] text-[#123D32] px-4 py-8 text-center border border-[#E6DEC8] ${className}`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#C6A15B]/45 text-[#123D32]">
          <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-serif text-sm font-semibold text-[#123D32]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
