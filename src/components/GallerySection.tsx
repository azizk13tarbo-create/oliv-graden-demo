import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryCategory, GalleryPhoto } from '../data/restaurant';
import { useRestaurantData } from '../context/RestaurantDataContext';
import { Reveal } from './Reveal';
import { ResilientImage } from './ResilientImage';

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'food', label: 'Food Photography' },
  { id: 'dining', label: 'Restaurant Interior' },
  { id: 'ambience', label: 'Dining Experience' },
  { id: 'exterior', label: 'Special Occasions' },
];

export function GallerySection() {
  const { galleryPhotos } = useRestaurantData();
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const visiblePhotos =
    filter === 'all'
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === filter);

  useEffect(() => {
    if (!lightboxPhoto) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = visiblePhotos.findIndex((p) => p.id === lightboxPhoto.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % visiblePhotos.length
            : (idx - 1 + visiblePhotos.length) % visiblePhotos.length;
        setLightboxPhoto(visiblePhotos[nextIdx]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxPhoto, visiblePhotos]);

  const stepLightbox = (dir: 1 | -1) => {
    if (!lightboxPhoto) return;
    const idx = visiblePhotos.findIndex((p) => p.id === lightboxPhoto.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + visiblePhotos.length) % visiblePhotos.length;
    setLightboxPhoto(visiblePhotos[nextIdx]);
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-24 bg-white py-20 md:py-28 border-b border-[#E6DEC8]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6A2B]">
                Visual Gallery
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-[#123D32]">
              Inside Olive Garden Restaurant
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#242424]/80">
              Explore real photography of our signature dishes, cozy booth seating, evening lighting, and garden entrance.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[42px] shrink-0 rounded px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-[#123D32] text-white'
                      : 'border border-[#E6DEC8] bg-[#F8F5ED] text-[#242424] hover:border-[#C6A15B] hover:text-[#123D32]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, index) => (
            <Reveal key={photo.id} delayMs={Math.min(index * 45, 220)}>
              <button
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className="group relative block w-full overflow-hidden rounded border border-[#E6DEC8] bg-[#F8F5ED] text-left transition-all duration-300 hover:border-[#C6A15B] hover:shadow-[0_16px_38px_rgba(18,61,50,0.12)] focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#123D32]/85 via-[#123D32]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#123D32]/80 text-[#E8D2A3] border border-[#C6A15B]/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8D2A3]">
                      {photo.categoryLabel}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold leading-snug text-white">
                      {photo.title}
                    </p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          data-testid="gallery-lightbox"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2B23]/92 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded border border-[#C6A15B]/50 bg-[#F8F5ED] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6DEC8] bg-[#123D32] px-5 py-3.5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D2A3]">
                {lightboxPhoto.categoryLabel}
              </p>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/25 text-white transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-[#123D32]">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className="max-h-[68vh] w-full object-contain bg-[#0C2B23]"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#123D32]/90 text-white border border-[#C6A15B]/60 hover:bg-[#C6A15B] hover:text-[#123D32]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#123D32]/90 text-white border border-[#C6A15B]/60 hover:bg-[#C6A15B] hover:text-[#123D32]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-6 py-5 bg-white">
              <h3 className="font-serif text-xl font-semibold text-[#123D32]">
                {lightboxPhoto.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#242424]/80">
                {lightboxPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
