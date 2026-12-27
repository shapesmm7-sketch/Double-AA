import {useEffect, useState} from 'react';
import {Expand, FileText, X} from 'lucide-react';
import {GALLERY_PHOTOS, SCHOOL_INFO, type GalleryPhoto} from '../data/schoolData';
import {SafeImage} from './SafeImage';

interface CampusGalleryProps {
  showFlyerModal: boolean;
  onCloseFlyerModal: () => void;
  onOpenFlyerModal: () => void;
}

export function CampusGallery({
  showFlyerModal,
  onCloseFlyerModal,
  onOpenFlyerModal,
}: CampusGalleryProps) {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhoto(null);
        onCloseFlyerModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCloseFlyerModal]);

  return (
    <section id="campus-life" className="py-16 lg:py-20 bg-white border-b border-[#14532D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#54685C] mb-2">
              Campus Life · Layibi, Gulu City
            </p>
            <h2
              className="font-display font-semibold text-[#132018] tracking-tight"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance'}}
            >
              Inside Double AA City School
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenFlyerModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#14532D] bg-[#F1F5F2] rounded-lg hover:bg-[#E4ECE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>View Official 2026 Flyer</span>
          </button>
        </div>

        {/* 2x2 Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GALLERY_PHOTOS.map((photo) => (
            <figure
              key={photo.id}
              className="group bg-[#FAFBF9] border border-[#14532D]/10 rounded-xl overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(photo)}
                className={`relative w-full ${photo.aspectClass} overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]`}
                aria-label={`Enlarge photograph: ${photo.title}`}
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackLabel={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/55 text-white opacity-90 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="p-5">
                <h3 className="text-base font-semibold text-[#132018] mb-1">{photo.title}</h3>
                <p className="text-sm text-[#4A5E52] leading-relaxed">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Photo Lightbox Modal */}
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
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F1F5F2] max-h-[70vh] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                className="w-full h-full max-h-[70vh] object-contain"
              />
            </div>
            <p className="px-5 py-4 text-sm text-[#3A4D42]">{activePhoto.caption}</p>
          </div>
        </div>
      )}

      {/* Official Flyer Modal */}
      {showFlyerModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Official 2026 Registration Flyer"
          onClick={onCloseFlyerModal}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#14532D]/10">
              <div>
                <h4 className="text-sm font-semibold text-[#132018]">
                  Official 2026 Admissions Flyer
                </h4>
                <p className="text-xs text-[#54685C]">{SCHOOL_INFO.fullName}</p>
              </div>
              <button
                type="button"
                onClick={onCloseFlyerModal}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#4A5E52] hover:bg-[#F1F5F2] cursor-pointer"
                aria-label="Close flyer preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#FAFBF9] max-h-[75vh] overflow-y-auto p-3 flex justify-center">
              <SafeImage
                src={SCHOOL_INFO.flyerImage}
                alt="Official 2026 Registration Flyer for Double AA City Nursery and Primary School"
                fallbackLabel="2026 Official Registration Flyer"
                className="w-full h-auto max-w-md rounded-lg border border-[#14532D]/10"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
