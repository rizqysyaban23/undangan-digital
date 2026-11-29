import React, { useEffect, useRef, useState } from 'react';
import { weddingConfig } from './config/weddingConfig';
import { getGuestNameFromUrl } from './utils/guestPersonalization';
import OpeningCover from './components/OpeningCover';
import HeroSection from './components/HeroSection';
import QuranSection from './components/QuranSection';
import CoupleSection from './components/CoupleSection';
import CountdownSection from './components/CountdownSection';
import EventsSection from './components/EventsSection';
import GallerySection from './components/GallerySection';
import GiftSection from './components/GiftSection';
import ClosingSection from './components/ClosingSection';
import AudioPlayer from './components/AudioPlayer';

/**
 * APLIKASI UTAMA UNDANGAN PERNIKAHAN DIGITAL
 * Tampilan khusus Mobile (max-w-[480px] di tengah layar, tanpa panel samping desktop),
 * dengan seluruh desain section tetap sama persis seperti sebelumnya.
 */
export default function App() {
  const [guestName, setGuestName] = useState(() => getGuestNameFromUrl());
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const hasStartedAtOffsetRef = useRef(false);

  const seekToStartTime = (audioEl) => {
    const startOffset = weddingConfig.music.startTime || 0;
    if (!audioEl || startOffset <= 0) return;

    const applySeek = () => {
      if (Number.isFinite(audioEl.duration) && audioEl.duration > startOffset) {
        audioEl.currentTime = startOffset;
      } else if (!Number.isFinite(audioEl.duration) || audioEl.duration === 0) {
        try {
          audioEl.currentTime = startOffset;
        } catch {
          // Abaikan jika metadata belum siap, akan ditangani oleh event loadedmetadata
        }
      }
    };

    if (audioEl.readyState >= 1) {
      applySeek();
    } else {
      audioEl.addEventListener('loadedmetadata', applySeek, { once: true });
    }
  };

  useEffect(() => {
    setGuestName(getGuestNameFromUrl(window.location.search));

    // Preload seluruh foto di latar belakang saat tamu masih di Opening Cover
    // agar ketika di-scroll semua foto sudah siap dan langsung muncul tanpa loading lama
    const allPhotos = [
      weddingConfig.visuals.heroPhoto,
      weddingConfig.couple.groom.photo,
      weddingConfig.couple.bride.photo,
      ...weddingConfig.gallery.map((g) => g.src),
      weddingConfig.visuals.closingPhoto,
    ];
    allPhotos.forEach((src) => {
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, []);

  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  const handleOpenInvitation = () => {
    setIsOpened(true);

    const audioEl = audioRef.current;
    if (audioEl) {
      if (!hasStartedAtOffsetRef.current) {
        seekToStartTime(audioEl);
        hasStartedAtOffsetRef.current = true;
      }

      const playPromise = audioEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  };

  const handleToggleAudio = () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    if (isPlaying) {
      audioEl.pause();
      setIsPlaying(false);
    } else {
      if (!hasStartedAtOffsetRef.current) {
        seekToStartTime(audioEl);
        hasStartedAtOffsetRef.current = true;
      }
      const playPromise = audioEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  };

  // Saat lagu selesai, ulangi kembali dari detik ke-21 (skip intro)
  const handleAudioEnded = () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    seekToStartTime(audioEl);
    const playPromise = audioEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <div className="min-h-screen w-full bg-light-blue-theme bg-kawung-navy text-midnight-navy relative overflow-x-hidden flex justify-center">
      {/* Elemen Audio Latar: Sinarengan — Denny Caknan (Mulai dari detik ke-21) */}
      <audio
        ref={audioRef}
        src={weddingConfig.music.src}
        preload="metadata"
        onEnded={handleAudioEnded}
      />

      {/* SECTION 01 — OPENING COVER */}
      <OpeningCover
        guestName={guestName}
        isOpened={isOpened}
        onOpenInvitation={handleOpenInvitation}
      />

      {/* KANVAS UTAMA UNDANGAN MOBILE (Max-width 480px seperti sebelumnya) */}
      <div className="w-full max-w-[480px] min-h-screen bg-ivory shadow-[0_0_70px_rgba(35,74,120,0.22)] relative z-10 overflow-x-hidden">
        <main className="w-full overflow-x-hidden">
          {/* SECTION 02 — HERO / MAIN COVER */}
          <HeroSection isOpened={isOpened} />

          {/* SECTION 03 — AYAT SUCI AL-QUR'AN */}
          <QuranSection isOpened={isOpened} />

          {/* SECTION 04 — MEMPELAI */}
          <CoupleSection isOpened={isOpened} />

          {/* SECTION 05 — COUNTDOWN */}
          <CountdownSection isOpened={isOpened} />

          {/* SECTION 06 — DETAIL ACARA */}
          <EventsSection isOpened={isOpened} />

          {/* SECTION 07 — PREWEDDING GALLERY */}
          <GallerySection isOpened={isOpened} />

          {/* SECTION 08 — WEDDING GIFT */}
          <GiftSection isOpened={isOpened} />
        </main>

        {/* SECTION 09 — CLOSING */}
        <ClosingSection isOpened={isOpened} />
      </div>

      {/* Tombol Kontrol Musik Latar */}
      <AudioPlayer
        isVisible={isOpened}
        isPlaying={isPlaying}
        onTogglePlay={handleToggleAudio}
      />
    </div>
  );
}
