import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import {
  GununganOrnament,
  JavaneseCornerOrnament,
  JavaneseDivider,
  MelatiOrnament,
} from './JavaneseOrnaments';
import { RevealItem } from './RevealOnScroll';

/**
 * SECTION 03 — AYAT SUCI AL-QUR'AN
 * Menggunakan RevealItem per-elemen sehingga kartu layout muncul lebih dulu,
 * lalu diikuti ornamen melati, ayat Arab, nama surah, dan terjemahan satu per satu saat di-scroll.
 */
export default function QuranSection({ isOpened = true }) {
  return (
    <section
      aria-label="Ayat Suci Al-Qur'an"
      className="relative py-16 sm:py-20 px-5 sm:px-8 bg-ivory bg-kawung-light text-midnight-navy overflow-hidden"
    >
      {/* Siluet Gunungan Halus di Latar Belakang */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <GununganOrnament
          className="w-64 h-80 opacity-[0.06]"
          primaryColor="#315E8C"
          secondaryColor="#9E8152"
        />
      </div>

      {/* 1. Layout Kartu Muncul Pertama Saat Tersentuh Scroll */}
      <RevealItem
        variant="layout"
        enabled={isOpened}
        className="relative z-10 max-w-lg mx-auto rounded-[2rem] border border-antique-gold/45 bg-warm-white/95 px-6 py-11 sm:px-10 sm:py-14 text-center flex flex-col items-center shadow-[0_12px_40px_rgba(35,74,120,0.08)]"
      >
        <div className="absolute inset-2.5 rounded-[1.6rem] border border-traditional-blue/15 pointer-events-none" />

        <JavaneseCornerOrnament
          position="top-left"
          color="#315E8C"
          secondaryColor="#9E8152"
          className="absolute top-2.5 left-2.5 w-11 h-11"
        />
        <JavaneseCornerOrnament
          position="top-right"
          color="#315E8C"
          secondaryColor="#9E8152"
          className="absolute top-2.5 right-2.5 w-11 h-11"
        />
        <JavaneseCornerOrnament
          position="bottom-left"
          color="#315E8C"
          secondaryColor="#9E8152"
          className="absolute bottom-2.5 left-2.5 w-11 h-11"
        />
        <JavaneseCornerOrnament
          position="bottom-right"
          color="#315E8C"
          secondaryColor="#9E8152"
          className="absolute bottom-2.5 right-2.5 w-11 h-11"
        />

        {/* 2. Ornamen Bunga Melati */}
        <RevealItem variant="text" delay={140} enabled={isOpened}>
          <MelatiOrnament
            className="w-11 h-11 mb-5 animate-pulse-subtle"
            color="#5B7FA3"
            accent="#9E8152"
          />
        </RevealItem>

        {/* 3. Teks Ayat Arab */}
        <RevealItem
          as="p"
          variant="text"
          delay={280}
          enabled={isOpened}
          dir="rtl"
          lang="ar"
          className="font-arabic text-2xl sm:text-[28px] leading-[2.2] text-midnight-navy px-1 mb-6"
        >
          {weddingConfig.quranVerse.arabic}
        </RevealItem>

        {/* 4. Nama Surah */}
        <RevealItem
          as="p"
          variant="text"
          delay={380}
          enabled={isOpened}
          className="font-royal text-xs sm:text-sm font-bold tracking-[0.28em] uppercase text-royal-blue mb-4"
        >
          {weddingConfig.quranVerse.surah}
        </RevealItem>

        {/* 5. Terjemahan dengan Lora */}
        <RevealItem
          as="blockquote"
          variant="text"
          delay={480}
          enabled={isOpened}
          className="font-editorial italic text-[15px] sm:text-base text-midnight-navy/85 leading-relaxed"
        >
          {weddingConfig.quranVerse.translation}
        </RevealItem>

        {/* 6. Separator Dekoratif Tradisional Jawa */}
        <RevealItem variant="text" delay={560} enabled={isOpened} className="w-full">
          <JavaneseDivider variant="light" className="mt-7" />
        </RevealItem>
      </RevealItem>
    </section>
  );
}
