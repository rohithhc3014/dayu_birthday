import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { PhotoFrame } from './PhotoFrame';

export const PhotoGallery: React.FC = () => {
  const photos = birthdayConfig.photos;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
  };

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section id="gallery" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/40 bg-[#FFF9F5]/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-[#E8C88F]">
          <Camera className="h-3.5 w-3.5 text-[#F8C8DC]" />
          <span>30 Cherished Frames</span>
        </div>
        <h2 className="font-display text-3xl font-bold text-[#FFF9F5] text-glow sm:text-5xl">
          Moments With You 📸
        </h2>
        <p className="font-romantic mt-3 text-lg italic text-[#F8C8DC] sm:text-xl">
          Thirty snapshots of smiles, warmth, and memories I hold closest to my heart.
        </p>
      </motion.div>

      {/* Responsive Polaroid Grid */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {photos.map((photo, index) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => openLightbox(index)}
            initial={{ opacity: 0, y: 26, rotate: photo.rotation }}
            whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
            whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: (index % 5) * 0.05 }}
            className="group relative flex flex-col rounded-sm bg-[#FFF9F5] p-3 pb-5 text-left shadow-[0_14px_35px_rgba(12,5,20,0.45)] transition-shadow hover:shadow-[0_22px_45px_rgba(248,200,220,0.3)] focus:outline-none focus:ring-2 focus:ring-[#E8C88F] cursor-pointer"
          >
            {/* Subtle top tape accent */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 rotate-1 rounded-xs bg-[#E8C88F]/55 backdrop-blur-xs"
            />

            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xs bg-[#F8C8DC]/20">
              <PhotoFrame
                src={photo.src}
                alt={photo.caption}
                label={`Photo ${String(photo.id).padStart(2, '0')}`}
                className="h-full w-full transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-2 top-2 rounded-full bg-[#30203F]/75 px-2 py-0.5 text-[10px] font-medium text-[#FFF9F5] backdrop-blur-xs">
                #{String(photo.id).padStart(2, '0')}
              </span>
            </div>

            <div className="mt-3 px-0.5">
              <p className="font-romantic text-base font-semibold leading-snug text-[#30203F] line-clamp-2">
                {photo.caption}
              </p>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#30203F]/65">
                <span>{photo.date}</span>
                <Heart className="h-3.5 w-3.5 text-[#EFA8C8] transition-transform group-hover:scale-125 group-hover:fill-[#EFA8C8]" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#180d22]/92 p-4 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF9F5]/25 bg-[#30203F]/80 text-[#FFF9F5] transition hover:bg-[#EFA8C8] hover:text-[#30203F] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFF9F5]/25 bg-[#30203F]/80 text-[#FFF9F5] transition hover:bg-[#EFA8C8] hover:text-[#30203F] sm:left-6 cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFF9F5]/25 bg-[#30203F]/80 text-[#FFF9F5] transition hover:bg-[#EFA8C8] hover:text-[#30203F] sm:right-6 cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-xl flex-col rounded-md bg-[#FFF9F5] p-3 pb-5 shadow-2xl sm:p-4 sm:pb-6"
            >
              <div className="relative aspect-[4/4.2] max-h-[65vh] w-full overflow-hidden rounded-xs bg-[#30203F]/10">
                <PhotoFrame
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  label={`Photo ${String(activePhoto.id).padStart(2, '0')}`}
                  className="h-full w-full"
                  eager
                />
              </div>

              <div className="mt-4 flex flex-col gap-1 px-1 text-center">
                <p className="font-romantic text-xl font-semibold text-[#30203F] sm:text-2xl">
                  {activePhoto.caption}
                </p>
                <div className="flex items-center justify-center gap-3 text-xs font-medium text-[#30203F]/65">
                  <span>{activePhoto.date}</span>
                  <span>•</span>
                  <span>
                    {selectedIndex + 1} / {photos.length}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#30203F]/45 sm:hidden">
                  Swipe left or right to browse
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
