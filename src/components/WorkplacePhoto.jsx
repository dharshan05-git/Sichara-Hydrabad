import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

/**
 * Displays clean workplace photography without visible placeholder clutter.
 */
export default function WorkplacePhoto({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  className = '',
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`overflow-hidden rounded-lg bg-brand-mint ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full ${aspectClass} object-cover`}
        />
      ) : (
        <div
          className={`flex w-full ${aspectClass} flex-col items-center justify-center gap-2 bg-brand-mint p-6 text-center text-brand-forest`}
        >
          <ImageIcon className="h-8 w-8 text-brand-deep" aria-hidden="true" />
          <p className="text-sm font-semibold">{alt}</p>
        </div>
      )}
    </div>
  );
}
