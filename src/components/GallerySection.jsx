import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { JavaneseDivider, MelatiOrnament } from './JavaneseOrnaments';
import { RevealItem } from './RevealOnScroll';

/**
 * SECTION 07 — PREWEDDING GALLERY
 * - Perbaikan bingkai foto di HP (iOS Safari & Android):
 *   `aspect-[3/4]` dan `aspect-[16/10]` diletakkan pada `<div>` gambar di dalam kartu,
 *   bukan pada `<button>` luar, serta tanpa `translate-y` yang membuat bagian bawah terpotong.
 *   Dengan demikian, bingkai putih dan garis border bawah selalu utuh 100% di semua layar HP.
 */
export default function GallerySection({ isOpened = true }) {
  const photos = weddingConfig.gallery;
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const isLightboxOpen = activeIndex !== null;

  const openLightbox = (index) => setActiveIndex(index);
  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
  }, [photos.length]);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, closeLightbox, showNext, showPrev]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
    if (touchStartX.current === null || touchEndX.current === null) return;
    const deltaX = touchStartX.current - touchEndX.current;
    if (deltaX > 45) showNext();
    else if (deltaX < -45) showPrev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Pola Grid Mobile 2 Kolom yang Sejajar & Proporsional (Tanpa translate-y yang memotong border bawah)
  const getGridSpanClass = (index) => {
    const spans = [
      'col-span-1',
      'col-span-1',
      'col-span-2',
      'col-span-1',
      'col-span-1',
      'col-span-2',
    ];
    return spans[index % spans.length];
  };

  const getInnerAspectClass = (index) => {
    const aspects = [
      'aspect-[3/4]',
      'aspect-[3/4]',
      'aspect-[16/11]',
      'aspect-[3/4]',
      'aspect-[3/4]',
      'aspect-[16/11]',
    ];
    return aspects[index % aspects.length];
  };

  return (
    <section
      id="galeri"
      aria-label="Galeri Foto Prewedding"
      className="relative py-20 px-5 sm:px-8 bg-ivory bg-kawung-light text-midnight-navy"
    >
      <div className="max-w-lg mx-auto">
        {/* Header Galeri */}
        <div className="text-center flex flex-col items-center mb-11">
          <RevealItem variant="text" delay={80} enabled={isOpened}>
            <MelatiOrnament className="w-9 h-9 mb-3" color="#315E8C" accent="#9E8152" />
          </RevealItem>

          <RevealItem
            as="p"
            variant="text"
            delay={180}
            enabled={isOpened}
            className="font-royal text-[11px] font-bold tracking-[0.34em] uppercase text-traditional-blue mb-2"
          >
            MOMEN KEBERSAMAAN
          </RevealItem>

          <RevealItem
            as="h2"
            variant="text"
            delay={280}
            enabled={isOpened}
            className="font-serif text-3xl sm:text-4xl font-semibold text-midnight-navy"
          >
            Prewedding Gallery
          </RevealItem>

          <RevealItem variant="text" delay={360} enabled={isOpened} className="w-full">
            <JavaneseDivider variant="light" className="mt-4" />
          </RevealItem>
        </div>

        {/* Grid Galeri dengan Bingkai Utuh (Tidak Terpotong di Bawah) */}
        <div className="grid grid-cols-2 gap-4 items-stretch">
          {photos.map((photo, index) => (
            <RevealItem
              key={photo.id}
              as="button"
              type="button"
              variant="photo"
              delay={(index % 2) * 140}
              enabled={isOpened}
              onClick={() => openLightbox(index)}
              data-testid={`gallery-item-${index}`}
              aria-label={`Perbesar ${photo.alt}`}
              className={`group block w-full rounded-[1.5rem] bg-warm-white p-2 border border-antique-gold/60 shadow-[0_8px_24px_rgba(35,74,120,0.1)] text-left transition-all duration-500 hover:border-royal-blue hover:shadow-xl focus:outline-none ${getGridSpanClass(
                index
              )}`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-[1.1rem] bg-sky-heritage ${getInnerAspectClass(
                  index
                )}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="eager"
                  decoding="async"
                  className="lux-image-inner block w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-royal-blue/0 group-hover:bg-royal-blue/25 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-warm-white/95 border border-antique-gold/70 text-midnight-navy font-royal font-bold text-[10px] tracking-[0.2em] uppercase shadow-sm">
                    <Maximize2 className="w-3 h-3 text-royal-blue" />
                    Lihat
                  </span>
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && photos[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tampilan Penuh Foto Prewedding"
          data-testid="gallery-lightbox"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-light-blue-theme/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-8 select-none text-midnight-navy"
        >
          <div className="w-full max-w-2xl flex items-center justify-between">
            <span className="font-royal text-xs font-bold tracking-[0.25em] uppercase text-royal-blue">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={closeLightbox}
              data-testid="lightbox-close"
              aria-label="Tutup tampilan foto"
              className="p-2.5 rounded-full bg-warm-white border border-traditional-blue/40 text-midnight-navy hover:bg-royal-blue hover:text-warm-white transition-colors shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full max-w-2xl flex-1 flex items-center justify-center my-4 overflow-hidden">
            <button
              type="button"
              onClick={showPrev}
              data-testid="lightbox-prev"
              aria-label="Foto sebelumnya"
              className="absolute left-1 sm:left-3 z-10 p-2.5 rounded-full bg-warm-white/90 border border-traditional-blue/40 text-midnight-navy hover:bg-royal-blue hover:text-warm-white transition-colors shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-h-[74vh] max-w-full flex flex-col items-center justify-center px-11 sm:px-14">
              <img
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                className="max-h-[70vh] w-auto object-contain rounded-3xl border border-antique-gold/60 bg-warm-white p-2 shadow-2xl transition-all duration-300"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              data-testid="lightbox-next"
              aria-label="Foto berikutnya"
              className="absolute right-1 sm:right-3 z-10 p-2.5 rounded-full bg-warm-white/90 border border-traditional-blue/40 text-midnight-navy hover:bg-royal-blue hover:text-warm-white transition-colors shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="w-full max-w-md text-center pb-2">
            <p className="font-editorial italic text-xs sm:text-sm text-midnight-navy/85">
              {photos[activeIndex].caption} • Geser layar (swipe) untuk melihat foto lainnya
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
