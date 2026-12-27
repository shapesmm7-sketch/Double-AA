import {useState} from 'react';
import {GraduationCap} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = 'w-full h-full object-cover',
  eager = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-[#EDF3EE] flex flex-col items-center justify-center p-6 text-center border border-[#14532D]/10">
        <GraduationCap className="w-8 h-8 text-[#14532D]/60 mb-2" aria-hidden="true" />
        <p className="text-xs font-medium text-[#14532D]">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
    />
  );
}
