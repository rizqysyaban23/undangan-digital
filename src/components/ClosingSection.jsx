import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import {
  GununganOrnament,
  JavaneseCornerOrnament,
  JavaneseDivider,
  MelatiOrnament,
  PendopoArchOrnament,
  RonceanMelatiGarland,
} from './JavaneseOrnaments';
import { RevealItem } from './RevealOnScroll';

/**
 * SECTION 09 — CLOSING (LIGHT BLUE ROYAL JAVANESE HERITAGE CLOSING)
 * - Tema Biru Muda Elegan (#D6E7F7) dengan kartu dalam Warm White yang bersih.
 * - Nama Panggilan: Rizky & Rama (Atas & Bawah).
 * - Warna teks tanggal pernikahan diperbaiki agar serasi, kontras, dan tidak bentrok
 *   dengan desain (menggunakan warna Royal Blue di dalam kapsul lembut berbingkai tipis).
 * - Setiap elemen muncul berurutan saat user scroll ke bawah (tidak muncul bersamaan).
 */
export default function ClosingSection({ isOpened = true }) {
  const { groom, bride } = weddingConfig.couple;

  return (
    <footer
      aria-label="Penutup Undangan Pernikahan"
      className="relative py-20 px-5 sm:px-8 bg-light-blue-theme bg-kawung-navy text-midnight-navy overflow-hidden border-t border-antique-gold/35"
    >
      {/* Siluet Gunungan Besar di Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <GununganOrnament
          className="w-80 h-[440px] opacity-[0.09]"
          primaryColor="#315E8C"
          secondaryColor="#9E8152"
        />
      </div>

      <div className="max-w-lg mx-auto">
        {/* 1. Layout Kartu Muncul Pertama Saat Tersentuh Scroll */}
        <RevealItem
          variant="layout"
          enabled={isOpened}
          className="relative rounded-[2.25rem] border border-antique-gold/60 bg-warm-white/90 backdrop-blur-sm p-7 sm:p-11 text-center flex flex-col items-center shadow-[0_22px_55px_rgba(35,74,120,0.15)] overflow-hidden"
        >
          <div className="absolute inset-2.5 rounded-[1.85rem] border border-traditional-blue/20 pointer-events-none" />

          {/* Untaian Roncean Melati di Kiri & Kanan Atas */}
          <div className="absolute top-2.5 left-6 pointer-events-none animate-sway-gentle">
            <RonceanMelatiGarland
              className="w-11 h-22"
              color="#315E8C"
              gold="#9E8152"
            />
          </div>
          <div className="absolute top-2.5 right-6 pointer-events-none animate-sway-gentle">
            <RonceanMelatiGarland
              className="w-11 h-22"
              color="#315E8C"
              gold="#9E8152"
              flip
            />
          </div>

          {/* Ornamen 4 Sudut Melengkung */}
          <JavaneseCornerOrnament
            position="top-left"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute top-3 left-3 w-13 h-13"
          />
          <JavaneseCornerOrnament
            position="top-right"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute top-3 right-3 w-13 h-13"
          />
          <JavaneseCornerOrnament
            position="bottom-left"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute bottom-3 left-3 w-13 h-13"
          />
          <JavaneseCornerOrnament
            position="bottom-right"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute bottom-3 right-3 w-13 h-13"
          />

          {/* 2. Bingkai Foto Kubah Keraton Jawa Melengkung */}
          <RevealItem
            variant="photo"
            delay={140}
            enabled={isOpened}
            className="relative w-48 sm:w-56 p-2.5 rounded-t-full rounded-b-[2rem] border border-antique-gold/65 bg-pale-blue mt-4 mb-7 shadow-lg"
          >
            <div className="w-full aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[1.65rem]">
              <img
                src={weddingConfig.visuals.closingPhoto}
                alt={`Prewedding ${groom.fullName} & ${bride.fullName}`}
                loading="eager"
                decoding="async"
                className="lux-image-inner block w-full h-full object-cover object-center"
              />
            </div>
          </RevealItem>

          {/* 3. Ornamen Melati */}
          <RevealItem variant="text" delay={200} enabled={isOpened}>
            <MelatiOrnament
              className="w-9 h-9 mb-5 animate-pulse-subtle"
              color="#315E8C"
              accent="#9E8152"
            />
          </RevealItem>

          {/* 4. Teks Penutup Paragraf 1 */}
          <RevealItem
            as="p"
            variant="text"
            delay={260}
            enabled={isOpened}
            className="font-editorial text-[15px] sm:text-base text-midnight-navy/90 leading-relaxed mb-4"
          >
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu kepada
            kami.
          </RevealItem>

          {/* 5. Teks Penutup Paragraf 2 */}
          <RevealItem
            as="p"
            variant="text"
            delay={340}
            enabled={isOpened}
            className="font-editorial text-[15px] sm:text-base text-traditional-blue leading-relaxed mb-5"
          >
            Terima kasih atas doa dan perhatian yang diberikan.
          </RevealItem>

          {/* 6. Salam Penutup */}
          <RevealItem
            as="p"
            variant="text"
            delay={420}
            enabled={isOpened}
            className="font-editorial italic font-medium text-[15px] sm:text-base text-royal-blue mb-7"
          >
            Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh.
          </RevealItem>

          <RevealItem variant="text" delay={480} enabled={isOpened} className="w-full">
            <JavaneseDivider variant="light" className="mb-6" />
          </RevealItem>

          {/* 7. Nama Panggilan Mempelai: Rizky & Rama (Atas & Bawah - Muncul Berurutan Saat Di-scroll) */}
          <div className="w-full flex flex-col items-center text-center select-none py-1">
            <RevealItem
              as="h2"
              variant="text"
              delay={180}
              enabled={isOpened}
              className="font-serif italic font-semibold tracking-[0.05em] couple-name-dark leading-[1.12] px-3 text-4xl sm:text-5xl"
            >
              {groom.shortName}
            </RevealItem>

            <RevealItem
              variant="text"
              delay={280}
              enabled={isOpened}
              className="my-2.5 sm:my-3 flex items-center justify-center gap-3"
            >
              <svg width="58" height="14" viewBox="0 0 58 14" fill="none" className="w-12 sm:w-14">
                <path
                  d="M2 7H42C48 7 52 2 56 2"
                  stroke="#9E8152"
                  strokeWidth="1.2"
                  strokeOpacity="0.85"
                  strokeLinecap="round"
                />
                <path
                  d="M20 7C26 7 30 12 36 12"
                  stroke="#315E8C"
                  strokeWidth="0.95"
                  strokeOpacity="0.65"
                  strokeLinecap="round"
                />
                <circle cx="41" cy="7" r="1.8" fill="#9E8152" />
              </svg>

              <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-antique-gold/65 bg-pale-blue flex items-center justify-center shadow-sm">
                <span className="font-calligraphy text-2xl sm:text-3xl text-gold-shimmer leading-none pr-0.5">
                  &amp;
                </span>
              </div>

              <svg
                width="58"
                height="14"
                viewBox="0 0 58 14"
                fill="none"
                className="w-12 sm:w-14 scale-x-[-1]"
              >
                <path
                  d="M2 7H42C48 7 52 2 56 2"
                  stroke="#9E8152"
                  strokeWidth="1.2"
                  strokeOpacity="0.85"
                  strokeLinecap="round"
                />
                <path
                  d="M20 7C26 7 30 12 36 12"
                  stroke="#315E8C"
                  strokeWidth="0.95"
                  strokeOpacity="0.65"
                  strokeLinecap="round"
                />
                <circle cx="41" cy="7" r="1.8" fill="#9E8152" />
              </svg>
            </RevealItem>

            <RevealItem
              as="h3"
              variant="text"
              delay={380}
              enabled={isOpened}
              className="font-serif italic font-semibold tracking-[0.05em] couple-name-dark leading-[1.12] px-3 text-4xl sm:text-5xl"
            >
              {bride.shortName}
            </RevealItem>
          </div>

          <RevealItem variant="text" delay={460} enabled={isOpened} className="mt-6">
            <PendopoArchOrnament
              className="w-36 h-10 opacity-85"
              color="#315E8C"
              secondary="#9E8152"
            />
          </RevealItem>
        </RevealItem>
      </div>
    </footer>
  );
}
