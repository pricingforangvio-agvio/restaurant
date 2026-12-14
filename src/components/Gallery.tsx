import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { gsap, useGSAP, isReducedMotion } from '../animations/gsapConfig';
import { GALLERY_ITEMS, type GalleryItem } from '../data/gallery';

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      // Babette #bannerLayout1 style: opposing fade-right (from left) & fade-left (from right)
      gsap.from('.gallery-header-left', {
        x: -60,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.gallery-header-right', {
        x: 60,
        opacity: 0,
        duration: 0.95,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      const items = gsap.utils.toArray<HTMLElement>('.gallery-item-card', sectionRef.current);
      items.forEach((item, idx) => {
        const fromLeft = idx % 2 === 0;
        gsap.from(item, {
          x: fromLeft ? -55 : 55,
          opacity: 0,
          duration: 0.95,
          delay: 0.08 * (idx % 3),
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: item,
            start: 'top 88%',
            once: true,
          },
        });

        const img = item.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              duration: 1.15,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: item,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-[#24170F] text-[#FFF5E8] py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#C49A54]/20">
          <div className="gallery-header-left space-y-3 will-change-transform">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C49A54]" />
              <span className="text-xs uppercase tracking-[0.26em] text-[#C49A54]">
                Visual Feast
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFF5E8]">
              Culinary Gallery
            </h2>
          </div>

          <p className="gallery-header-right max-w-md text-sm sm:text-base text-[#FFF5E8]/70 will-change-transform">
            Select any photograph to inspect our South Indian dishes and
            traditional brass-and-leaf presentation up close.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="gallery-grid mt-12 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-6 md:row-span-2 min-h-[360px] md:min-h-[540px]'
                : idx === 1
                ? 'md:col-span-6 min-h-[260px]'
                : idx === 4
                ? 'md:col-span-12 lg:col-span-6 min-h-[260px]'
                : 'md:col-span-3 min-h-[260px]';

            return (
              <button
                key={item.id}
                type="button"
                data-cursor="image"
                onClick={() => setSelectedIndex(idx)}
                className={`gallery-item-card group relative overflow-hidden border border-[#C49A54]/30 hover:border-[#C49A54] text-left transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#C49A54] ${spanClass}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A100A]/88 via-[#1A100A]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#24170F]/80 border border-[#C49A54]/45 text-[#DFBD7E] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#C49A54]">
                    {item.category}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl text-[#FFF5E8] mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[80] bg-[#1A100A]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#24170F] border border-[#C49A54]/45 shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#1A100A]/85 border border-[#C49A54]/50 text-[#FFF5E8] hover:border-[#C49A54]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative bg-[#1A100A]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedItem.id}
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    initial={{ opacity: 0.4, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.25 }}
                    className="w-full max-h-[68vh] object-contain mx-auto"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#1A100A]/80 border border-[#C49A54]/45 text-[#FFF5E8] hover:border-[#C49A54]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#1A100A]/80 border border-[#C49A54]/45 text-[#FFF5E8] hover:border-[#C49A54]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 border-t border-[#C49A54]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-tamil text-xs text-[#C49A54]">
                    {selectedItem.tamilTitle}
                  </p>
                  <h3 className="font-display text-2xl text-[#FFF5E8] mt-0.5">
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm text-[#FFF5E8]/75 mt-1">
                    {selectedItem.description}
                  </p>
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C49A54] shrink-0">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
