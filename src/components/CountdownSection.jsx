import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import {
  JavaneseCornerOrnament,
  JavaneseDivider,
  MelatiOrnament,
} from './JavaneseOrnaments';
import { RevealItem } from './RevealOnScroll';

function calculateCountdownState() {
  const now = Date.now();
  const startTime = new Date(weddingConfig.weddingDate.targetIsoWIB).getTime();
  const endTime = new Date(weddingConfig.weddingDate.endIsoWIB).getTime();

  const diff = startTime - now;

  if (diff <= 0) {
    const isCompleted = now >= endTime;
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      status: isCompleted ? 'completed' : 'ongoing',
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    status: 'upcoming',
  };
}

/**
 * SECTION 05 — COUNTDOWN
 * - Judul hanya menampilkan tanggal "Sabtu, 05 Desember 2026" (tanpa jam 09.00 WIB).
 * - Animasi judul, kotak kartu countdown, dan angka muncul bertahap saat di-scroll.
 */
export default function CountdownSection({ isOpened = true }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateCountdownState());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateCountdownState());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const padNumber = (num) => String(Math.max(0, num)).padStart(2, '0');

  const timeItems = [
    { label: 'Hari', value: padNumber(timeLeft.days) },
    { label: 'Jam', value: padNumber(timeLeft.hours) },
    { label: 'Menit', value: padNumber(timeLeft.minutes) },
    { label: 'Detik', value: padNumber(timeLeft.seconds) },
  ];

  return (
    <section
      aria-label="Hitung Mundur Hari Pernikahan"
      className="relative py-16 sm:py-20 px-5 sm:px-8 bg-ivory bg-kawung-light text-midnight-navy"
    >
      <div className="max-w-lg mx-auto text-center flex flex-col items-center">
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
          MENUJU HARI BAHAGIA
        </RevealItem>

        {/* Judul Tanpa Jam (Hanya Tanggal Pernikahan) */}
        <RevealItem
          as="h2"
          variant="text"
          delay={280}
          enabled={isOpened}
          className="font-serif text-2xl sm:text-3xl font-semibold text-midnight-navy mb-8"
        >
          {weddingConfig.weddingDate.fullDateLabel}
        </RevealItem>

        {/* Layout Kotak Angka Countdown Muncul Setelah Judul */}
        <RevealItem
          variant="layout"
          delay={120}
          enabled={isOpened}
          data-testid="countdown-grid"
          className="relative w-full rounded-[2rem] border border-antique-gold/60 bg-warm-white px-3 py-8 sm:px-6 sm:py-9 shadow-[0_12px_35px_rgba(35,74,120,0.08)]"
        >
          <div className="absolute inset-2 rounded-[1.6rem] border border-traditional-blue/15 pointer-events-none" />
          <JavaneseCornerOrnament
            position="top-left"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute top-2 left-2 w-8 h-8"
          />
          <JavaneseCornerOrnament
            position="top-right"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute top-2 right-2 w-8 h-8"
          />
          <JavaneseCornerOrnament
            position="bottom-left"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute bottom-2 left-2 w-8 h-8"
          />
          <JavaneseCornerOrnament
            position="bottom-right"
            color="#315E8C"
            secondaryColor="#9E8152"
            className="absolute bottom-2 right-2 w-8 h-8"
          />

          <div className="relative z-10 grid grid-cols-4 divide-x divide-antique-gold/40">
            {timeItems.map((item, idx) => (
              <RevealItem
                key={item.label}
                variant="text"
                delay={220 + idx * 110}
                enabled={isOpened}
                className="flex flex-col items-center justify-center px-1.5 sm:px-3"
              >
                <span className="font-serif text-3xl sm:text-5xl font-bold text-midnight-navy tracking-tight leading-none mb-2">
                  {item.value}
                </span>
                <span className="font-royal text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-traditional-blue">
                  {item.label}
                </span>
              </RevealItem>
            ))}
          </div>

          {timeLeft.status === 'ongoing' && (
            <p className="mt-6 pt-4 border-t border-antique-gold/30 font-editorial italic text-sm text-royal-blue">
              Alhamdulillah, rangkaian acara pernikahan sedang berlangsung hari ini.
            </p>
          )}

          {timeLeft.status === 'completed' && (
            <p className="mt-6 pt-4 border-t border-antique-gold/30 font-editorial italic text-sm text-royal-blue">
              Alhamdulillah, rangkaian acara pernikahan pada 05 Desember 2026 telah terlaksana.
            </p>
          )}
        </RevealItem>

        <RevealItem variant="text" delay={260} enabled={isOpened} className="w-full">
          <JavaneseDivider variant="light" className="mt-10" />
        </RevealItem>
      </div>
    </section>
  );
}
