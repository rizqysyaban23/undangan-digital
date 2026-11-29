import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import {
  GununganOrnament,
  JavaneseCornerOrnament,
  JavaneseDivider,
  PendopoArchOrnament,
} from './JavaneseOrnaments';
import { RevealItem } from './RevealOnScroll';

/**
 * SECTION 04 — MEMPELAI (ROYAL JAVANESE EDITORIAL PORTRAIT)
 * - Hanya menampilkan nama panjang mempelai saja (Muhamad Rizky Afandi & Anisa Riady Ramadhan).
 * - Setiap foto, label, dan nama panjang diobservasi satu per satu saat user scroll ke bawah,
 *   sehingga tidak muncul bersamaan.
 */
export default function CoupleSection({ isOpened = true }) {
  const { groom, bride } = weddingConfig.couple;

  return (
    <section
      id="mempelai"
      aria-label="Profil Kedua Mempelai"
      className="relative py-20 px-5 sm:px-8 bg-light-blue-theme/55 bg-parang-subtle text-midnight-navy border-y border-antique-gold/35 overflow-hidden"
    >
      <div className="max-w-lg mx-auto flex flex-col items-center text-center">
        {/* Header Ornamen Pendopo Jawa */}
        <RevealItem variant="text" delay={80} enabled={isOpened}>
          <PendopoArchOrnament
            className="w-40 h-12 mb-2"
            color="#315E8C"
            secondary="#9E8152"
          />
        </RevealItem>

        {/* PROFIL MEMPELAI PRIA */}
        <div className="w-full flex flex-col items-center mt-4">
          {/* 1. Foto Groom Muncul Saat Tersentuh Scroll */}
          <RevealItem
            variant="photo"
            delay={100}
            enabled={isOpened}
            className="relative w-60 sm:w-68 p-3 bg-warm-white rounded-t-full rounded-b-[2.25rem] border border-antique-gold/65 shadow-[0_18px_45px_rgba(35,74,120,0.14)] mb-6 group"
          >
            <div className="absolute inset-2 rounded-t-full rounded-b-[1.85rem] border border-traditional-blue/25 pointer-events-none z-10" />
            <JavaneseCornerOrnament
              position="bottom-left"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute bottom-2.5 left-2.5 w-10 h-10 z-20"
            />
            <JavaneseCornerOrnament
              position="bottom-right"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute bottom-2.5 right-2.5 w-10 h-10 z-20"
            />
            <div className="w-full aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[1.85rem] bg-sky-heritage">
              <img
                src={groom.photo}
                alt={groom.photoAlt}
                loading="eager"
                decoding="async"
                className="lux-image-inner block w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </RevealItem>

          {/* 2. Label THE GROOM Muncul Setelah Foto */}
          <RevealItem
            as="p"
            variant="text"
            delay={220}
            enabled={isOpened}
            className="font-royal text-[11px] sm:text-xs font-bold tracking-[0.36em] uppercase text-traditional-blue mb-2"
          >
            {groom.roleLabel}
          </RevealItem>

          {/* 3. Nama Panjang Mempelai Pria Muncul Setelah Label */}
          <RevealItem
            as="h2"
            variant="text"
            delay={340}
            enabled={isOpened}
            className="font-serif italic text-[32px] sm:text-[38px] font-semibold couple-name-light tracking-wide leading-tight px-2"
          >
            {groom.fullName}
          </RevealItem>

          {/* 4. Garis Sulur Emas */}
          <RevealItem
            variant="text"
            delay={440}
            enabled={isOpened}
            className="mt-2.5 flex items-center gap-2"
          >
            <span className="w-10 h-[1px] bg-antique-gold/65" />
            <span className="w-1.5 h-1.5 rotate-45 bg-antique-gold" />
            <span className="w-10 h-[1px] bg-antique-gold/65" />
          </RevealItem>
        </div>

        {/* Lencana '&' Kaligrafi di Tengah */}
        <RevealItem
          variant="text"
          delay={150}
          enabled={isOpened}
          className="my-10 flex flex-col items-center justify-center"
        >
          <div className="flex items-center gap-4">
            <span className="w-14 h-[1px] bg-antique-gold/60" />
            <div className="w-12 h-12 rounded-full border border-antique-gold/65 bg-warm-white shadow-sm flex items-center justify-center">
              <span className="font-calligraphy text-3xl text-royal-blue select-none pr-0.5">
                &amp;
              </span>
            </div>
            <span className="w-14 h-[1px] bg-antique-gold/60" />
          </div>
        </RevealItem>

        {/* PROFIL MEMPELAI WANITA */}
        <div className="w-full flex flex-col items-center">
          {/* 1. Foto Bride Muncul Saat User Scroll ke Bagian Bride */}
          <RevealItem
            variant="photo"
            delay={100}
            enabled={isOpened}
            className="relative w-60 sm:w-68 p-3 bg-warm-white rounded-t-full rounded-b-[2.25rem] border border-antique-gold/65 shadow-[0_18px_45px_rgba(35,74,120,0.14)] mb-6 group"
          >
            <div className="absolute inset-2 rounded-t-full rounded-b-[1.85rem] border border-traditional-blue/25 pointer-events-none z-10" />
            <JavaneseCornerOrnament
              position="bottom-left"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute bottom-2.5 left-2.5 w-10 h-10 z-20"
            />
            <JavaneseCornerOrnament
              position="bottom-right"
              color="#315E8C"
              secondaryColor="#9E8152"
              className="absolute bottom-2.5 right-2.5 w-10 h-10 z-20"
            />
            <div className="w-full aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[1.85rem] bg-sky-heritage">
              <img
                src={bride.photo}
                alt={bride.photoAlt}
                loading="eager"
                decoding="async"
                className="lux-image-inner block w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </RevealItem>

          {/* 2. Label THE BRIDE */}
          <RevealItem
            as="p"
            variant="text"
            delay={220}
            enabled={isOpened}
            className="font-royal text-[11px] sm:text-xs font-bold tracking-[0.36em] uppercase text-traditional-blue mb-2"
          >
            {bride.roleLabel}
          </RevealItem>

          {/* 3. Nama Panjang Mempelai Wanita */}
          <RevealItem
            as="h2"
            variant="text"
            delay={340}
            enabled={isOpened}
            className="font-serif italic text-[32px] sm:text-[38px] font-semibold couple-name-light tracking-wide leading-tight px-2"
          >
            {bride.fullName}
          </RevealItem>

          {/* 4. Garis Sulur Emas */}
          <RevealItem
            variant="text"
            delay={440}
            enabled={isOpened}
            className="mt-2.5 flex items-center gap-2"
          >
            <span className="w-10 h-[1px] bg-antique-gold/65" />
            <span className="w-1.5 h-1.5 rotate-45 bg-antique-gold" />
            <span className="w-10 h-[1px] bg-antique-gold/65" />
          </RevealItem>
        </div>

        <RevealItem
          variant="text"
          delay={200}
          enabled={isOpened}
          className="mt-12 flex flex-col items-center"
        >
          <GununganOrnament
            className="w-12 h-16 opacity-75 mb-2"
            primaryColor="#315E8C"
            secondaryColor="#9E8152"
          />
          <JavaneseDivider variant="light" />
        </RevealItem>
      </div>
    </section>
  );
}
