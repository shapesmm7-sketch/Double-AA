import {useEffect, useState} from 'react';
import {Expand, ShoppingBag, X} from 'lucide-react';
import {OUTING_SHOPPING_PHOTOS, OUTING_SHOPPING_PILLARS, type GalleryPhoto} from '../data/schoolData';
import {SafeImage} from './SafeImage';

export function OutingShoppingSection() {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="outing-shopping" className="py-14 lg:py-20 bg-white border-b border-[#14532D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Single Heading & Description */}
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-medium text-[#854D0E] mb-2 inline-flex items-center gap-1.5">
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Co-Curricular Life · Field Visits &amp; Practical Learning</span>
          </p>
          <h2
            className="font-display font-semibold text-[#132018] tracking-tight mb-3"
            style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance'}}
          >
            Outing &amp; Shopping
          </h2>
          <p className="text-sm sm:text-base text-[#3A4D42] leading-relaxed">
            Learning extends beyond classroom walls through supervised educational outings and supermarket visits—giving our pupils hands-on exposure to everyday goods, good manners, teamwork, and joyful discovery.
          </p>
        </div>

        {/* All 4 Outing & Shopping Photos Together in One Compact Grid */}
        <div className="bg-[#FAFBF9] border border-[#14532D]/10 rounded-xl p-3 sm:p-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {OUTING_SHOPPING_PHOTOS.map((photo) => {
              const isPortrait = photo.id === 'outing-toy-section';
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  className="group relative aspect-[4/3] rounded-lg overflow-hidden bg-[#F1F5F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  aria-label={`Enlarge outing photograph: ${photo.title}`}
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.title}
                    className={`w-full h-full object-cover ${
                      isPortrait ? 'object-[center_26%]' : 'object-center'
                    } transition-transform duration-300 group-hover:scale-[1.04]`}
                  />
                  <span className="absolute top-2 right-2 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-black/50 text-white opacity-90 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 mt-4 border-t border-[#14532D]/10">
            {OUTING_SHOPPING_PILLARS.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-sm font-semibold text-[#14532D] mb-1">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-[#4A5E52] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#14532D]/10">
              <h4 className="text-sm font-semibold text-[#132018]">{activePhoto.title}</h4>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#4A5E52] hover:bg-[#F1F5F2] cursor-pointer"
                aria-label="Close outing image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F1F5F2] max-h-[72vh] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                className="w-full h-full max-h-[72vh] object-contain"
              />
            </div>
            <p className="px-5 py-4 text-sm text-[#3A4D42]">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
