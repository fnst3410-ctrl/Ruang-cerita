import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  aspect?: '16:9' | '4:3' | 'stretch';
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  figureNumber,
  aspect = '16:9',
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  const aspectClass =
    aspect === 'stretch'
      ? 'h-full min-h-[300px]'
      : aspect === '4:3'
        ? 'aspect-[4/3]'
        : 'aspect-[16/9]';

  return (
    <figure className={`w-full ${className}`}>
      <div
        className={`relative w-full overflow-hidden border border-stone-200/90 bg-stone-100 dark:border-stone-800 dark:bg-stone-900 ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-stone-200/70 via-stone-100 to-stone-200/50 p-8 text-center dark:from-stone-900 dark:via-stone-800/80 dark:to-stone-900">
            <BookOpen className="h-6 w-6 text-stone-500 dark:text-stone-400" aria-hidden="true" />
            <p className="max-w-sm font-serif text-sm italic text-stone-600 dark:text-stone-400">
              {alt}
            </p>
          </div>
        )}
      </div>
      {(caption || figureNumber) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-2 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
          {figureNumber && (
            <span className="font-mono text-[11px] tracking-wide text-stone-700 dark:text-stone-300">
              {figureNumber}
            </span>
          )}
          {figureNumber && caption && <span aria-hidden="true">—</span>}
          {caption && <span className="italic">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
