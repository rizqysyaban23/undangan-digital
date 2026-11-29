import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import {
  GununganOrnament,
  JavaneseCornerOrnament,
  JavaneseDivider,
  PendopoArchOrnament,
  RonceanMelatiGarland,
  RoyalCoupleNames,
} from './JavaneseOrnaments';

/**
 * SECTION 02 — HERO / MAIN COVER (LIGHT BLUE HERITAGE EDITION)
 * - Tema Biru Muda Elegan (#D6E7F7) yang bersih dan tidak ramai.
 * - Animasi muncul bertahap (Pendopo -> Foto Kubah -> Rizky -> & -> Rama -> Tanggal)
 *   tepat setelah tombol Buka Undangan diklik.
 */
export default function HeroSection({ isOpened }) {
  const [heroAnimate, setHeroAnimate] = useState(false);

  useEffect(() => {
    if (!isOpened) {
      setHeroAnimate(false);
      return;
    }
    const timer = setTimeout(() => {
      setHeroAnimate(true);
    }, 420);

    return () => clearTimeout(timer);
  }, [isOpened]);

  return (
    <section
      id="beranda"
      aria-label="Hero Pernikahan"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-light-blue-theme bg-kawung-navy text-midnight-navy py-12 px-5 sm:px-8"
    >
      {/* Overlay Gradasi Biru Muda Cerah & Lembut */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(235,243,250,0.92) 0%, rgba(214,231,247,0.75) 50%, rgba(248,245,239,0.96) 100%)',
        }}
      />

      {/* Bingkai Ornamen Luar Section Melengkung */}
      <div className="absolute inset-3.5 sm:inset-5 rounded-[2.25rem] border border-traditional-blue/30 pointer-events-none" />
      <JavaneseCornerOrnament
        position="top-left"
        color="#315E8C"
        secondaryColor="#9E8152"
        className="absolute top-4 left-4 sm:top-6 sm:left-6 w-14 h-14 sm:w-16 sm:h-16"
      />
      <JavaneseCornerOrnament
        position="top-right"
        color="#315E8C"
        secondaryColor="#9E8152"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-14 h-14 sm:w-16 sm:h-16"
      />

      {/* Untaian Roncean Melati Menggantung */}
      <div className="absolute top-3.5 left-8 sm:left-12 pointer-events-none animate-sway-gentle">
        <RonceanMelatiGarland
          className="w-12 h-24 sm:w-16 sm:h-32"
          color="#315E8C"
          gold="#9E8152"
        />
      </div>
      <div className="absolute top-3.5 right-8 sm:right-12 pointer-events-none animate-sway-gentle">
        <RonceanMelatiGarland
          className="w-12 h-24 sm:w-16 sm:h-32"
          color="#315E8C"
          gold="#9E8152"
          flip
        />
      </div>

      {/* Konten Utama Hero (Bersih & Elegan) */}
      <div
        className={`relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center ${
          heroAnimate ? 'is-visible' : ''
        }`}
      >
        <div className="lux-item delay-100">
          <PendopoArchOrnament
            className="w-40 sm:w-48 h-12 mb-2"
            color="#315E8C"
            secondary="#9E8152"
          />
        </div>

        <p className="lux-item delay-200 font-royal text-[11px] sm:text-xs font-bold tracking-[0.38em] uppercase text-traditional-blue mb-5">
          THE WEDDING OF
        </p>

        {/* Bingkai Foto Kubah Keraton Jawa */}
        <div className="lux-image-frame delay-300 relative w-64 sm:w-72 p-2.5 rounded-t-full rounded-b-[2.25rem] border border-antique-gold/65 bg-warm-white shadow-[0_18px_45px_rgba(35,74,120,0.18)] mb-8">
          <div className="absolute inset-1.5 rounded-t-full rounded-b-[1.85rem] border border-traditional-blue/25 pointer-events-none z-10" />
          <div className="w-full aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[1.85rem] bg-sky-heritage">
            <img
              src={weddingConfig.visuals.heroPhoto}
              alt={`Prewedding ${weddingConfig.couple.groom.fullName} & ${weddingConfig.couple.bride.fullName}`}
              loading="eager"
              fetchpriority="high"
              decoding="async"
              className="lux-image-inner block w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20 bg-warm-white px-3 py-1 rounded-full border border-antique-gold/60 shadow-sm">
            <GununganOrnament
              className="w-6 h-8"
              primaryColor="#315E8C"
              secondaryColor="#9E8152"
            />
          </div>
        </div>

        {/* Nama Panggilan Mempelai: Rizky & Rama (Atas & Bawah - Muncul Berurutan) */}
        <RoyalCoupleNames
          groomShort={weddingConfig.couple.groom.shortName}
          brideShort={weddingConfig.couple.bride.shortName}
          size="hero"
          delays={['delay-400', 'delay-500', 'delay-600']}
        />

        <div className="lux-item delay-700 w-full">
          <JavaneseDivider variant="light" className="my-5" />
        </div>

        <p className="lux-item delay-800 font-royal text-xs sm:text-sm font-bold tracking-[0.24em] uppercase text-royal-blue">
          {weddingConfig.weddingDate.fullDateLabel}
        </p>
      </div>
    </section>
  );
}
