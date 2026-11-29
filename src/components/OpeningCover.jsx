import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import {
  GununganOrnament,
  JavaneseCornerOrnament,
  JavaneseDivider,
  RonceanMelatiGarland,
  RoyalCoupleNames,
} from './JavaneseOrnaments';

/**
 * SECTION 01 — OPENING COVER
 * Dikembalikan persis seperti desain sebelumnya (lega, bersih, dan menutupi layar penuh
 * agar konten di belakangnya tidak bocor terlihat sebelum dibuka).
 */
export default function OpeningCover({ guestName, isOpened, onOpenInvitation }) {
  const [isEntered, setIsEntered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsEntered(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenClick = () => {
    if (isOpened) return;
    onOpenInvitation();
  };

  return (
    <section
      aria-label="Opening Cover Undangan Pernikahan"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-light-blue-theme bg-kawung-navy text-midnight-navy transition-all duration-[1300ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isOpened
          ? '-translate-y-full opacity-0 scale-105 pointer-events-none'
          : 'translate-y-0 opacity-100 scale-100'
      }`}
    >
      {/* Cahaya Radial Biru Muda Lembut */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(255, 253, 249, 0.72) 0%, rgba(197, 221, 243, 0.88) 78%)',
        }}
      />

      {/* Siluet Gunungan Besar Transparan di Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <GununganOrnament
          className="w-[340px] h-[480px] sm:w-[440px] sm:h-[600px] opacity-[0.11] animate-pulse-subtle"
          primaryColor="#315E8C"
          secondaryColor="#9E8152"
        />
      </div>

      {/* Kanvas Utama Mobile-First dengan Tepian Lengkung */}
      <div className="relative w-full h-full max-w-[480px] mx-auto p-4 sm:p-6 flex items-center justify-center">
        <div
          className={`relative w-full h-full max-h-[840px] rounded-[2.25rem] border border-antique-gold/60 bg-warm-white/80 backdrop-blur-md px-6 py-8 sm:px-10 sm:py-10 flex flex-col items-center justify-between text-center overflow-hidden shadow-[0_25px_70px_rgba(35,74,120,0.18)] ${
            isEntered ? 'is-visible' : ''
          }`}
        >
          {/* Garis Bingkai Dalam Melengkung */}
          <div className="absolute inset-2.5 sm:inset-3 rounded-[1.85rem] border border-traditional-blue/25 pointer-events-none" />
          <div className="absolute inset-4 rounded-[1.6rem] border border-antique-gold/20 pointer-events-none" />

          {/* Untaian Roncean Melati Menggantung di Kiri & Kanan Atas */}
          <div className="absolute top-2.5 left-7 sm:left-9 pointer-events-none z-10 animate-sway-gentle">
            <RonceanMelatiGarland
              className="w-12 h-24 sm:w-14 sm:h-28"
              color="#315E8C"
              gold="#9E8152"
            />
          </div>
          <div className="absolute top-2.5 right-7 sm:right-9 pointer-events-none z-10 animate-sway-gentle">
            <RonceanMelatiGarland
              className="w-12 h-24 sm:w-14 sm:h-28"
              color="#315E8C"
              gold="#9E8152"
              flip
            />
          </div>

          {/* Ornamen 4 Sudut Melengkung Ukiran Lung-lungan Jawa */}
          <JavaneseCornerOrnament
            position="top-left"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute top-3 left-3 w-14 h-14 sm:w-16 sm:h-16"
          />
          <JavaneseCornerOrnament
            position="top-right"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute top-3 right-3 w-14 h-14 sm:w-16 sm:h-16"
          />
          <JavaneseCornerOrnament
            position="bottom-left"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute bottom-3 left-3 w-14 h-14 sm:w-16 sm:h-16"
          />
          <JavaneseCornerOrnament
            position="bottom-right"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute bottom-3 right-3 w-14 h-14 sm:w-16 sm:h-16"
          />

          {/* Bagian Atas: Gunungan & Tajuk Undangan */}
          <div className="relative z-10 flex flex-col items-center pt-1">
            <div className="lux-item delay-100">
              <GununganOrnament
                className="w-16 h-24 sm:w-20 sm:h-28 mb-2 animate-float-slow"
                primaryColor="#315E8C"
                secondaryColor="#9E8152"
              />
            </div>
            <p className="lux-item delay-200 font-royal text-[11px] sm:text-xs font-bold tracking-[0.38em] uppercase text-traditional-blue">
              THE WEDDING OF
            </p>
          </div>

          {/* Bagian Tengah: Nama Panggilan Mempelai (Rizky & Rama - Atas & Bawah) */}
          <div className="relative z-10 my-auto py-3 flex flex-col items-center w-full">
            <RoyalCoupleNames
              groomShort={weddingConfig.couple.groom.shortName}
              brideShort={weddingConfig.couple.bride.shortName}
              size="cover"
              delays={['delay-200', 'delay-300', 'delay-400']}
            />

            <div className="lux-item delay-500 w-full">
              <JavaneseDivider variant="light" className="my-4" />
            </div>

            <p className="lux-item delay-500 font-royal text-sm sm:text-base font-bold tracking-[0.32em] text-royal-blue">
              {weddingConfig.weddingDate.numericDateLabel}
            </p>
          </div>

          {/* Bagian Bawah: Kartu Nama Tamu Melengkung & Tombol Kapsul Buka Undangan */}
          <div className="relative z-10 w-full flex flex-col items-center pb-1">
            <div className="lux-item delay-600 relative w-full max-w-[330px] rounded-3xl border border-traditional-blue/35 bg-gradient-to-b from-pale-blue/90 to-light-blue-theme/75 px-6 py-4 mb-5 shadow-sm">
              <div className="absolute inset-1.5 rounded-[1.2rem] border border-antique-gold/25 pointer-events-none" />
              <p className="font-editorial italic text-xs text-traditional-blue mb-1">
                Kepada Yth.
              </p>
              <p
                data-testid="opening-guest-name"
                className="font-serif text-xl sm:text-2xl font-bold text-midnight-navy tracking-wide break-words leading-snug"
              >
                {guestName}
              </p>
            </div>

            <div className="lux-item delay-700">
              <button
                type="button"
                onClick={handleOpenClick}
                data-testid="open-invitation-btn"
                className="group relative inline-flex items-center justify-center px-10 py-3.5 rounded-full border border-royal-blue bg-royal-blue text-warm-white font-royal text-[11px] sm:text-xs tracking-[0.28em] uppercase shadow-[0_8px_25px_rgba(35,74,120,0.28)] transition-all duration-500 hover:bg-traditional-blue hover:border-traditional-blue hover:shadow-[0_10px_30px_rgba(35,74,120,0.38)] active:scale-[0.98]"
              >
                <span className="relative z-10">BUKA UNDANGAN</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
