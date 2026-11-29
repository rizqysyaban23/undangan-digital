import React from 'react';
import { Disc3, Play } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

/**
 * KONTROL MUSIK LATAR (Terkunci di kanan bawah dalam kontainer mobile 430px)
 */
export default function AudioPlayer({ isVisible, isPlaying, onTogglePlay }) {
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 pointer-events-none px-5 flex justify-end">
      <button
        type="button"
        onClick={onTogglePlay}
        data-testid="audio-toggle-btn"
        aria-label={
          isPlaying
            ? `Hentikan musik ${weddingConfig.music.title} — ${weddingConfig.music.artist}`
            : `Putar musik ${weddingConfig.music.title} — ${weddingConfig.music.artist}`
        }
        title={`${weddingConfig.music.title} — ${weddingConfig.music.artist}`}
        className="pointer-events-auto group relative w-11 h-11 rounded-full bg-warm-white/95 border border-royal-blue/60 text-royal-blue shadow-[0_8px_25px_rgba(35,74,120,0.22)] flex items-center justify-center transition-all duration-300 hover:bg-royal-blue hover:text-warm-white focus:outline-none"
      >
        {isPlaying && (
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-full border border-dashed border-antique-gold/75 animate-slow-spin pointer-events-none"
          />
        )}

        {isPlaying ? (
          <Disc3 className="w-5 h-5 text-royal-blue group-hover:text-warm-white animate-slow-spin" strokeWidth={1.6} />
        ) : (
          <Play className="w-4 h-4 ml-0.5" strokeWidth={1.8} />
        )}
      </button>
    </div>
  );
}
