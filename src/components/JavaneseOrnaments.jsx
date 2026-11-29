import React from 'react';

/**
 * Ornamen Kayon / Gunungan Wayang Jawa (Pohon Kehidupan / Kalpataru & Gapura Pendopo)
 * Simbol sakral pembuka babak baru kehidupan dalam budaya Jawa.
 */
export function GununganOrnament({
  className = 'w-28 h-40',
  primaryColor = '#B7A078',
  secondaryColor = '#6F8EAE',
}) {
  return (
    <svg
      viewBox="0 0 200 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} select-none pointer-events-none`}
      aria-hidden="true"
    >
      {/* Siluet Luar Gunungan (Kayon) */}
      <path
        d="M100 10C114 42 156 84 170 138C180 176 164 218 146 254H54C36 218 20 176 30 138C44 84 86 42 100 10Z"
        stroke={primaryColor}
        strokeWidth="1.6"
        strokeOpacity="0.85"
        fill={primaryColor}
        fillOpacity="0.06"
      />
      {/* Siluet Dalam Gunungan */}
      <path
        d="M100 26C112 54 146 90 158 138C166 172 152 210 137 244H63C48 210 34 172 42 138C54 90 88 54 100 26Z"
        stroke={secondaryColor}
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeDasharray="3 3"
      />

      {/* Batang Tengah Pohon Kehidupan (Kalpataru) */}
      <line
        x1="100"
        y1="38"
        x2="100"
        y2="205"
        stroke={primaryColor}
        strokeWidth="1.4"
        strokeOpacity="0.75"
      />

      {/* Sulur Cabang Lung-Lungan Simetris (Atas, Tengah, Bawah) */}
      <path
        d="M100 78C86 78 74 68 74 56C74 47 82 42 88 47C93 51 90 60 83 60"
        stroke={primaryColor}
        strokeWidth="1.2"
        strokeOpacity="0.75"
      />
      <path
        d="M100 78C114 78 126 68 126 56C126 47 118 42 112 47C107 51 110 60 117 60"
        stroke={primaryColor}
        strokeWidth="1.2"
        strokeOpacity="0.75"
      />

      <path
        d="M100 118C76 118 58 102 58 84C58 72 69 65 78 72C85 78 81 91 71 91"
        stroke={secondaryColor}
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      <path
        d="M100 118C124 118 142 102 142 84C142 72 131 65 122 72C115 78 119 91 129 91"
        stroke={secondaryColor}
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />

      <path
        d="M100 162C68 162 46 142 46 120C46 104 60 95 72 104C80 111 76 126 64 126"
        stroke={primaryColor}
        strokeWidth="1.2"
        strokeOpacity="0.75"
      />
      <path
        d="M100 162C132 162 154 142 154 120C154 104 140 95 128 104C120 111 124 126 136 126"
        stroke={primaryColor}
        strokeWidth="1.2"
        strokeOpacity="0.75"
      />

      {/* Siluet Atap Joglo / Gapura Keraton di Dasar Gunungan */}
      <path
        d="M58 244L74 214L88 198H112L126 214L142 244H58Z"
        stroke={primaryColor}
        strokeWidth="1.3"
        strokeOpacity="0.85"
        fill={primaryColor}
        fillOpacity="0.1"
      />
      <path
        d="M86 244V216C86 208 92 204 100 204C108 204 114 208 114 216V244"
        stroke={secondaryColor}
        strokeWidth="1.1"
        strokeOpacity="0.7"
      />

      {/* Aksen Melati & Puncak Mustaka */}
      <circle cx="100" cy="10" r="3" fill={primaryColor} />
      <circle cx="100" cy="44" r="2.5" fill={primaryColor} />
      <circle cx="100" cy="96" r="3" fill={secondaryColor} />
      <circle cx="100" cy="140" r="3" fill={primaryColor} />
      <circle cx="100" cy="182" r="2.5" fill={secondaryColor} />
      {/* Alas Gunungan */}
      <path d="M40 254H160" stroke={primaryColor} strokeWidth="1.5" strokeOpacity="0.8" />
      <path d="M56 262H144" stroke={secondaryColor} strokeWidth="1" strokeOpacity="0.55" />
    </svg>
  );
}

/**
 * Untaian Roncean Bunga Melati Jawa (Menggantung di Sudut / Atas Section)
 */
export function RonceanMelatiGarland({
  className = 'w-20 h-36',
  color = '#DCE7F2',
  gold = '#B7A078',
  flip = false,
}) {
  return (
    <svg
      viewBox="0 0 90 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? 'scale-x-[-1]' : ''} select-none pointer-events-none`}
      aria-hidden="true"
    >
      {/* Tali Untaian Utama & Cabang */}
      <path d="M24 0V132" stroke={gold} strokeWidth="0.9" strokeOpacity="0.6" />
      <path d="M54 0V96" stroke={gold} strokeWidth="0.8" strokeOpacity="0.45" />

      {/* Kuncup-kuncup Melati Untaian 1 */}
      {[18, 38, 58, 78, 98, 118].map((y, idx) => (
        <g key={y}>
          <path
            d={`M24 ${y - 7}C28 ${y - 2} 28 ${y + 3} 24 ${y + 8}C20 ${y + 3} 20 ${y - 2} 24 ${y - 7}Z`}
            fill={color}
            fillOpacity={0.85 - idx * 0.08}
            stroke={gold}
            strokeWidth="0.6"
          />
          <circle cx="24" cy={y - 8} r="1.6" fill={gold} />
        </g>
      ))}

      {/* Bunga Melati Mekar di Ujung Untaian 1 */}
      <g transform="translate(24, 142)">
        <path d="M0 -11C4 -4 4 0 0 0C-4 0 -4 -4 0 -11Z" fill={color} fillOpacity="0.9" />
        <path d="M0 11C4 4 4 0 0 0C-4 0 -4 4 0 11Z" fill={color} fillOpacity="0.9" />
        <path d="M-11 0C-4 -4 0 -4 0 0C0 4 -4 4 -11 0Z" fill={color} fillOpacity="0.9" />
        <path d="M11 0C4 -4 0 -4 0 0C0 4 4 4 11 0Z" fill={color} fillOpacity="0.9" />
        <circle cx="0" cy="0" r="2.8" fill={gold} />
      </g>

      {/* Kuncup-kuncup Melati Untaian 2 */}
      {[16, 36, 56, 76].map((y, idx) => (
        <g key={y}>
          <path
            d={`M54 ${y - 6}C57.5 ${y - 1.5} 57.5 ${y + 2.5} 54 ${y + 7}C50.5 ${y + 2.5} 50.5 ${y - 1.5} 54 ${y - 6}Z`}
            fill={color}
            fillOpacity={0.75 - idx * 0.1}
            stroke={gold}
            strokeWidth="0.5"
          />
          <circle cx="54" cy={y - 7} r="1.4" fill={gold} />
        </g>
      ))}

      {/* Bunga Melati Mekar di Ujung Untaian 2 */}
      <g transform="translate(54, 104) scale(0.82)">
        <path d="M0 -11C4 -4 4 0 0 0C-4 0 -4 -4 0 -11Z" fill={color} fillOpacity="0.85" />
        <path d="M0 11C4 4 4 0 0 0C-4 0 -4 4 0 11Z" fill={color} fillOpacity="0.85" />
        <path d="M-11 0C-4 -4 0 -4 0 0C0 4 -4 4 -11 0Z" fill={color} fillOpacity="0.85" />
        <path d="M11 0C4 -4 0 -4 0 0C0 4 4 4 11 0Z" fill={color} fillOpacity="0.85" />
        <circle cx="0" cy="0" r="2.8" fill={gold} />
      </g>
    </svg>
  );
}

/**
 * Ornamen Bunga Melati Klasik (Dusty Blue / Antique Gold)
 */
export function MelatiOrnament({
  className = 'w-12 h-12',
  color = '#6F8EAE',
  accent = '#B7A078',
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M50 10C58 28 58 38 50 50C42 38 42 28 50 10Z"
        stroke={color}
        strokeWidth="1.4"
        fill={color}
        fillOpacity="0.16"
      />
      <path
        d="M50 90C58 72 58 62 50 50C42 62 42 72 50 90Z"
        stroke={color}
        strokeWidth="1.4"
        fill={color}
        fillOpacity="0.16"
      />
      <path
        d="M10 50C28 42 38 42 50 50C38 58 28 58 10 50Z"
        stroke={color}
        strokeWidth="1.4"
        fill={color}
        fillOpacity="0.16"
      />
      <path
        d="M90 50C72 42 62 42 50 50C62 58 72 58 90 50Z"
        stroke={color}
        strokeWidth="1.4"
        fill={color}
        fillOpacity="0.16"
      />
      <path
        d="M22 22C36 29 42 36 50 50C36 42 29 36 22 22Z"
        stroke={accent}
        strokeWidth="1.1"
        strokeOpacity="0.8"
      />
      <path
        d="M78 22C64 29 58 36 50 50C64 42 71 36 78 22Z"
        stroke={accent}
        strokeWidth="1.1"
        strokeOpacity="0.8"
      />
      <path
        d="M22 78C36 71 42 64 50 50C36 58 29 64 22 78Z"
        stroke={accent}
        strokeWidth="1.1"
        strokeOpacity="0.8"
      />
      <path
        d="M78 78C64 71 58 64 50 50C64 58 71 64 78 78Z"
        stroke={accent}
        strokeWidth="1.1"
        strokeOpacity="0.8"
      />
      <circle cx="50" cy="50" r="5" fill={accent} />
      <circle cx="50" cy="50" r="9.5" stroke={accent} strokeWidth="0.9" strokeOpacity="0.65" />
    </svg>
  );
}

/**
 * Separator Dekoratif Tradisional Jawa (Ukiran Lung-Lungan Keraton & Melati)
 */
export function JavaneseDivider({
  variant = 'light',
  className = '',
}) {
  const lineColor = variant === 'dark' ? '#6F8EAE' : '#315E8C';
  const accentColor = '#B7A078';

  return (
    <div
      className={`flex items-center justify-center gap-2.5 sm:gap-3.5 select-none ${className}`}
      aria-hidden="true"
    >
      <svg width="130" height="26" viewBox="0 0 130 26" fill="none" className="w-24 sm:w-32">
        <path
          d="M2 13H82C92 13 96 4 105 4C112 4 116 9 116 13C116 17 111 20 106 18C102 16 104 11 108 11"
          stroke={accentColor}
          strokeWidth="1.15"
          strokeOpacity="0.8"
        />
        <path
          d="M22 13C34 13 40 20 48 20C54 20 58 16 58 13"
          stroke={lineColor}
          strokeWidth="0.95"
          strokeOpacity="0.65"
        />
        <circle cx="72" cy="13" r="2.2" fill={accentColor} />
        <circle cx="20" cy="13" r="1.5" fill={lineColor} />
      </svg>

      <MelatiOrnament className="w-7 h-7 shrink-0" color={lineColor} accent={accentColor} />

      <svg
        width="130"
        height="26"
        viewBox="0 0 130 26"
        fill="none"
        className="w-24 sm:w-32 scale-x-[-1]"
      >
        <path
          d="M2 13H82C92 13 96 4 105 4C112 4 116 9 116 13C116 17 111 20 106 18C102 16 104 11 108 11"
          stroke={accentColor}
          strokeWidth="1.15"
          strokeOpacity="0.8"
        />
        <path
          d="M22 13C34 13 40 20 48 20C54 20 58 16 58 13"
          stroke={lineColor}
          strokeWidth="0.95"
          strokeOpacity="0.65"
        />
        <circle cx="72" cy="13" r="2.2" fill={accentColor} />
        <circle cx="20" cy="13" r="1.5" fill={lineColor} />
      </svg>
    </div>
  );
}

/**
 * Ornamen Sudut Ukiran Lung-lungan Keraton Jawa Simetris (Dengan Tepian Melengkung / Curved Corner)
 */
export function JavaneseCornerOrnament({
  position = 'top-left',
  color = '#B7A078',
  secondaryColor = '#6F8EAE',
  className = 'w-16 h-16 sm:w-20 sm:h-20',
}) {
  const rotationMap = {
    'top-left': '',
    'top-right': 'scale-x-[-1]',
    'bottom-left': 'scale-y-[-1]',
    'bottom-right': 'scale-[-1]',
  };

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${rotationMap[position] || ''} pointer-events-none select-none`}
      aria-hidden="true"
    >
      {/* Garis Sudut Melengkung Ganda Keraton (Curved Corner Arch) */}
      <path
        d="M4 84V30C4 15.64 15.64 4 30 4H84"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.82"
        strokeLinecap="round"
      />
      <path
        d="M12 66V32C12 20.95 20.95 12 32 12H66"
        stroke={secondaryColor}
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />

      {/* Sulur Ukiran Jawa Melengkung (Lung-lungan) */}
      <path
        d="M12 40C23 40 31 32 31 21C31 16 27 13 23 15C19 17 21 23 25 23"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.85"
        strokeLinecap="round"
      />
      <path
        d="M40 12C40 23 32 31 21 31"
        stroke={color}
        strokeWidth="1.1"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <path
        d="M12 54C27 54 39 42 39 27C39 42 51 54 66 54"
        stroke={secondaryColor}
        strokeWidth="1"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <circle cx="29" cy="29" r="2.4" fill={color} />
      <circle cx="15" cy="15" r="2.2" fill={color} />
    </svg>
  );
}

/**
 * Mahkota & Siluet Arsitektur Pendopo Keraton Jawa
 */
export function PendopoArchOrnament({
  className = 'w-52 h-16',
  color = '#B7A078',
  secondary = '#6F8EAE',
}) {
  return (
    <svg
      viewBox="0 0 260 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} select-none pointer-events-none`}
      aria-hidden="true"
    >
      {/* Atap Tajug / Joglo Keraton */}
      <path
        d="M18 64L68 42L104 16H156L192 42L242 64H18Z"
        stroke={color}
        strokeWidth="1.3"
        strokeOpacity="0.75"
        fill={color}
        fillOpacity="0.06"
      />
      <path
        d="M42 64L84 46L112 24H148L176 46L218 64"
        stroke={secondary}
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      {/* Sulur Makutha (Mahkota Jawa) di Puncak */}
      <path
        d="M130 4C135 10 142 14 150 14C142 14 135 18 130 24C125 18 118 14 110 14C118 14 125 10 130 4Z"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.2"
      />
      {/* Tiang Soko Guru */}
      <line x1="94" y1="46" x2="94" y2="64" stroke={color} strokeWidth="1.2" strokeOpacity="0.65" />
      <line x1="116" y1="32" x2="116" y2="64" stroke={color} strokeWidth="1.2" strokeOpacity="0.65" />
      <line x1="144" y1="32" x2="144" y2="64" stroke={color} strokeWidth="1.2" strokeOpacity="0.65" />
      <line x1="166" y1="46" x2="166" y2="64" stroke={color} strokeWidth="1.2" strokeOpacity="0.65" />
      {/* Lengkungan Gapura Tengah */}
      <path
        d="M116 48C116 40 122 36 130 36C138 36 144 40 144 48"
        stroke={color}
        strokeWidth="1.1"
        strokeOpacity="0.75"
      />
      <circle cx="130" cy="14" r="2.2" fill={color} />
    </svg>
  );
}

/**
 * Komposisi Tipografi Mewah Nama Panggilan Mempelai (Rizky & Rama)
 * Disusun Atas dan Bawah (Vertikal) dengan animasi muncul berurutan (Rizky -> & -> Rama).
 */
export function RoyalCoupleNames({
  groomShort = 'Rizky',
  brideShort = 'Rama',
  size = 'default', // 'cover' | 'hero' | 'closing' | 'aside'
  delays = ['delay-200', 'delay-300', 'delay-400'],
}) {
  const nameSizeClasses = {
    cover: 'text-5xl sm:text-6xl',
    hero: 'text-5xl sm:text-6xl',
    closing: 'text-4xl sm:text-5xl',
    aside: 'text-5xl xl:text-6xl',
  }[size] || 'text-5xl sm:text-6xl';

  const [d1, d2, d3] = delays;

  return (
    <div className="relative w-full flex flex-col items-center text-center select-none py-1">
      {/* Nama Panggilan Mempelai Pria (Atas) */}
      <h1
        className={`lux-item ${d1} font-serif italic font-semibold tracking-[0.05em] couple-name-dark leading-[1.12] px-3 ${nameSizeClasses}`}
      >
        {groomShort}
      </h1>

      {/* Lencana '&' Keraton dengan Sulur Ukiran Emas (Tengah) */}
      <div className={`lux-item ${d2} my-2.5 sm:my-3 flex items-center justify-center gap-3`}>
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

        <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-antique-gold/65 bg-warm-white/85 flex items-center justify-center shadow-[0_4px_16px_rgba(49,94,140,0.16)]">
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
      </div>

      {/* Nama Panggilan Mempelai Wanita (Bawah) */}
      <h2
        className={`lux-item ${d3} font-serif italic font-semibold tracking-[0.05em] couple-name-dark leading-[1.12] px-3 ${nameSizeClasses}`}
      >
        {brideShort}
      </h2>
    </div>
  );
}

