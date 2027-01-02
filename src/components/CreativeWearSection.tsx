import {useEffect, useState} from 'react';
import {Expand, Sparkles, X} from 'lucide-react';
import {CREATIVE_WEAR} from '../data/schoolData';
import {SafeImage} from './SafeImage';

export function CreativeWearSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const {photo} = CREATIVE_WEAR;

  return (
    <section id="creative-wear" className="py-14 lg:py-20 bg-white border-b border-[#14532D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Single Heading & Description (on top on mobile, top-right on desktop) */}
          <div className="md:col-span-7 md:col-start-6 md:row-start-1 md:self-end">
            <p className="text-xs font-medium text-[#854D0E] mb-2 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{CREATIVE_WEAR.eyebrow}</span>
            </p>
            <h2
              className="font-display font-semibold text-[#132018] tracking-tight mb-3"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance'}}
            >
              {CREATIVE_WEAR.title}
            </h2>
            <p className="text-sm sm:text-base text-[#3A4D42] leading-relaxed max-w-2xl">
              {CREATIVE_WEAR.description}
            </p>
          </div>

          {/* Portrait Creative Wear Showcase (below heading on mobile, left column on desktop) */}
          <div className="md:col-span-5 md:col-start-1 md:row-start-1 md:row-span-2">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="group relative block w-full max-w-sm mx-auto md:mx-0 aspect-[3/4] rounded-xl overflow-hidden bg-[#F1F5F2] border border-[#14532D]/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              aria-label={`Enlarge photograph: ${photo.title}`}
            >
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                fallbackLabel={photo.title}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/50 text-white opacity-90 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
          </div>

          {/* Key Highlights (below photo on mobile, bottom-right on desktop) */}
          <div className="md:col-span-7 md:col-start-6 md:row-start-2 md:self-start">
            <div className="divide-y divide-[#14532D]/10 border-t border-b border-[#14532D]/10">
              {CREATIVE_WEAR.highlights.map((item, idx) => (
                <div key={item.title} className="py-4 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-[#854D0E] pt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#14532D] mb-0.5">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#4A5E52] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#14532D]/10">
              <h4 className="text-sm font-semibold text-[#132018]">{photo.title}</h4>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#4A5E52] hover:bg-[#F1F5F2] cursor-pointer"
                aria-label="Close Creative Wear image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F1F5F2] max-h-[75vh] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                fallbackLabel={photo.title}
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>
            <p className="px-5 py-4 text-sm text-[#3A4D42]">{photo.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
