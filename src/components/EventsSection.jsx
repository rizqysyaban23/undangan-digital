import React from 'react';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import {
  GununganOrnament,
  JavaneseCornerOrnament,
  JavaneseDivider,
  PendopoArchOrnament,
} from './JavaneseOrnaments';
import { RevealItem } from './RevealOnScroll';

/**
 * SECTION 06 — DETAIL ACARA (LIGHT BLUE & WARM WHITE ROYAL JAVANESE CARDS)
 * - Card 1: AKAD NIKAH (Waktu: "09.00 WIB", Tema Biru Muda Keraton #D6E7F7)
 * - Card 2: SYUKURAN (Waktu: "11.00 WIB – selesai", Tema Warm White & Soft Blue)
 * - Layout kartu muncul lebih dulu saat di-scroll, diikuti judul, detail, dan tombol secara bertahap.
 */
export default function EventsSection({ isOpened = true }) {
  const { akad, mendoa } = weddingConfig.events;

  return (
    <section
      id="acara"
      aria-label="Detail Acara Pernikahan"
      className="relative py-20 px-5 sm:px-8 bg-pale-blue bg-kawung-light text-midnight-navy border-t border-antique-gold/35"
    >
      <div className="max-w-lg mx-auto">
        {/* Header Section (Muncul Bertahap Saat Di-scroll) */}
        <div className="text-center flex flex-col items-center mb-12">
          <RevealItem variant="text" delay={80} enabled={isOpened}>
            <PendopoArchOrnament
              className="w-40 h-12 mb-2"
              color="#315E8C"
              secondary="#9E8152"
            />
          </RevealItem>

          <RevealItem
            as="p"
            variant="text"
            delay={180}
            enabled={isOpened}
            className="font-royal text-[11px] font-bold tracking-[0.34em] uppercase text-traditional-blue mb-2"
          >
            RANGKAIAN ACARA
          </RevealItem>

          <RevealItem
            as="h2"
            variant="text"
            delay={280}
            enabled={isOpened}
            className="font-serif text-3xl sm:text-4xl font-semibold text-midnight-navy"
          >
            Waktu &amp; Tempat
          </RevealItem>

          <RevealItem variant="text" delay={360} enabled={isOpened} className="w-full">
            <JavaneseDivider variant="light" className="mt-4" />
          </RevealItem>
        </div>

        {/* Susunan Vertikal Kartu Acara */}
        <div className="flex flex-col gap-9">
          {/* CARD 1 — AKAD NIKAH (Light Blue Keraton Theme) */}
          <RevealItem
            as="article"
            variant="layout"
            enabled={isOpened}
            className="relative rounded-[2.25rem] bg-gradient-to-b from-light-blue-theme via-sky-heritage/90 to-light-blue-theme bg-kawung-navy text-midnight-navy border border-antique-gold/65 p-7 sm:p-10 flex flex-col justify-between shadow-[0_18px_45px_rgba(35,74,120,0.16)] overflow-hidden"
          >
            <div className="absolute inset-2.5 rounded-[1.85rem] border border-traditional-blue/25 pointer-events-none" />
            <JavaneseCornerOrnament
              position="top-left"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute top-3 left-3 w-12 h-12"
            />
            <JavaneseCornerOrnament
              position="top-right"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute top-3 right-3 w-12 h-12"
            />
            <JavaneseCornerOrnament
              position="bottom-left"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute bottom-3 left-3 w-12 h-12"
            />
            <JavaneseCornerOrnament
              position="bottom-right"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute bottom-3 right-3 w-12 h-12"
            />

            <div className="relative z-10 text-center flex flex-col items-center">
              <RevealItem variant="text" delay={140} enabled={isOpened}>
                <GununganOrnament
                  className="w-11 h-16 mb-2"
                  primaryColor="#315E8C"
                  secondaryColor="#9E8152"
                />
              </RevealItem>

              <RevealItem
                as="h3"
                variant="text"
                delay={240}
                enabled={isOpened}
                className="font-royal text-2xl sm:text-3xl font-bold tracking-[0.16em] text-midnight-navy mb-5"
              >
                {akad.title}
              </RevealItem>

              <RevealItem
                variant="text"
                delay={300}
                enabled={isOpened}
                className="w-20 h-[1px] bg-antique-gold/70 mb-6"
              />

              <ul className="space-y-5 text-center w-full max-w-xs mx-auto mb-8">
                <RevealItem
                  as="li"
                  variant="text"
                  delay={360}
                  enabled={isOpened}
                  className="flex flex-col items-center gap-1.5"
                >
                  <Calendar className="w-4 h-4 text-royal-blue" strokeWidth={1.6} />
                  <span className="font-editorial text-base sm:text-lg font-medium text-midnight-navy">
                    {akad.dayDate}
                  </span>
                </RevealItem>

                <RevealItem
                  as="li"
                  variant="text"
                  delay={460}
                  enabled={isOpened}
                  className="flex flex-col items-center gap-1.5"
                >
                  <Clock className="w-4 h-4 text-royal-blue" strokeWidth={1.6} />
                  <span className="font-sans text-sm sm:text-base tracking-wide font-semibold text-royal-blue">
                    {akad.time}
                  </span>
                </RevealItem>

                <RevealItem
                  as="li"
                  variant="text"
                  delay={560}
                  enabled={isOpened}
                  className="flex flex-col items-center gap-1.5"
                >
                  <MapPin className="w-4 h-4 text-royal-blue" strokeWidth={1.6} />
                  <span className="font-serif text-2xl font-bold text-midnight-navy leading-snug">
                    {akad.venue}
                  </span>
                  <span className="font-editorial text-xs sm:text-sm text-midnight-navy/85 leading-relaxed">
                    {akad.address}
                  </span>
                </RevealItem>
              </ul>
            </div>

            <RevealItem
              variant="text"
              delay={660}
              enabled={isOpened}
              className="relative z-10 text-center pt-1"
            >
              <a
                href={akad.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="maps-link-akad"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-9 py-3.5 rounded-full border border-royal-blue bg-royal-blue text-warm-white font-royal text-[11px] tracking-[0.24em] uppercase transition-all duration-300 hover:bg-traditional-blue hover:border-traditional-blue shadow-[0_6px_20px_rgba(35,74,120,0.22)]"
              >
                <span>{akad.buttonText}</span>
                <ExternalLink className="w-3.5 h-3.5 text-soft-blue" strokeWidth={1.6} />
              </a>
            </RevealItem>
          </RevealItem>

          {/* CARD 2 — SYUKURAN (Warm White & Soft Blue Keraton Theme) */}
          <RevealItem
            as="article"
            variant="layout"
            enabled={isOpened}
            className="relative rounded-[2.25rem] bg-warm-white text-midnight-navy border border-antique-gold/65 p-7 sm:p-10 flex flex-col justify-between shadow-[0_16px_40px_rgba(35,74,120,0.1)] overflow-hidden"
          >
            <div className="absolute inset-2.5 rounded-[1.85rem] border border-traditional-blue/25 pointer-events-none" />
            <JavaneseCornerOrnament
              position="top-left"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute top-3 left-3 w-12 h-12"
            />
            <JavaneseCornerOrnament
              position="top-right"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute top-3 right-3 w-12 h-12"
            />
            <JavaneseCornerOrnament
              position="bottom-left"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute bottom-3 left-3 w-12 h-12"
            />
            <JavaneseCornerOrnament
              position="bottom-right"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute bottom-3 right-3 w-12 h-12"
            />

            <div className="relative z-10 text-center flex flex-col items-center">
              <RevealItem variant="text" delay={140} enabled={isOpened}>
                <GununganOrnament
                  className="w-11 h-16 mb-2"
                  primaryColor="#315E8C"
                  secondaryColor="#9E8152"
                />
              </RevealItem>

              <RevealItem
                as="h3"
                variant="text"
                delay={240}
                enabled={isOpened}
                className="font-royal text-2xl sm:text-3xl font-bold tracking-[0.16em] text-midnight-navy mb-5"
              >
                {mendoa.title}
              </RevealItem>

              <RevealItem
                variant="text"
                delay={300}
                enabled={isOpened}
                className="w-20 h-[1px] bg-traditional-blue/55 mb-6"
              />

              <ul className="space-y-5 text-center w-full max-w-xs mx-auto mb-8">
                <RevealItem
                  as="li"
                  variant="text"
                  delay={360}
                  enabled={isOpened}
                  className="flex flex-col items-center gap-1.5"
                >
                  <Calendar className="w-4 h-4 text-royal-blue" strokeWidth={1.6} />
                  <span className="font-editorial text-base sm:text-lg font-medium text-midnight-navy">
                    {mendoa.dayDate}
                  </span>
                </RevealItem>

                <RevealItem
                  as="li"
                  variant="text"
                  delay={460}
                  enabled={isOpened}
                  className="flex flex-col items-center gap-1.5"
                >
                  <Clock className="w-4 h-4 text-royal-blue" strokeWidth={1.6} />
                  <span className="font-sans text-sm sm:text-base tracking-wide text-royal-blue font-semibold">
                    {mendoa.time}
                  </span>
                </RevealItem>

                <RevealItem
                  as="li"
                  variant="text"
                  delay={560}
                  enabled={isOpened}
                  className="flex flex-col items-center gap-1.5"
                >
                  <MapPin className="w-4 h-4 text-royal-blue" strokeWidth={1.6} />
                  <span className="font-serif text-2xl font-bold text-midnight-navy leading-snug">
                    {mendoa.venue}
                  </span>
                  <span className="font-editorial text-xs sm:text-sm text-midnight-navy/85 leading-relaxed">
                    {mendoa.address}
                  </span>
                </RevealItem>
              </ul>
            </div>

            <RevealItem
              variant="text"
              delay={660}
              enabled={isOpened}
              className="relative z-10 text-center pt-1"
            >
              <a
                href={mendoa.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="maps-link-mendoa"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-9 py-3.5 rounded-full border border-royal-blue bg-light-blue-theme/70 text-royal-blue font-royal font-bold text-[11px] tracking-[0.24em] uppercase transition-all duration-300 hover:bg-royal-blue hover:text-warm-white shadow-[0_6px_20px_rgba(35,74,120,0.14)]"
              >
                <span>{mendoa.buttonText}</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.6} />
              </a>
            </RevealItem>
          </RevealItem>
        </div>
      </div>
    </section>
  );
}
