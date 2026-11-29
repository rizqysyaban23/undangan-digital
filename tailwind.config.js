/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tema utama yang sebelumnya Midnight Navy kini diubah ke Biru Muda Elegan,
        // sementara warna teks gelap menggunakan deep-navy / royal-blue agar tetap kontras & terbaca.
        'midnight-navy': '#1B3B63', // Untuk teks utama agar tetap tajam & terbaca jelas
        'light-blue-theme': '#D6E7F7', // Pengganti background Midnight Navy -> Biru Muda Utama
        'sky-heritage': '#C5DDF3', // Variasi Biru Muda Keraton untuk kartu & gradien
        'pale-blue': '#EBF3FA', // Biru Muda sangat lembut
        'royal-blue': '#234A78',
        'traditional-blue': '#315E8C',
        'dusty-blue': '#5B7FA3',
        'soft-blue': '#DCEAF7',
        'ivory': '#F8F5EF',
        'warm-white': '#FFFDF9',
        'muted-silver': '#C7CED7',
        'antique-gold': '#9E8152', // Emas antik yang lebih tegas di atas background biru muda
      },
      fontFamily: {
        royal: ['"Cinzel Decorative"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', '"Pinyon Script"', 'cursive'],
        calligraphy: ['"Pinyon Script"', '"Great Vibes"', 'cursive'],
        editorial: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', '"Scheherazade New"', 'serif'],
      },
      keyframes: {
        'slow-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '0.78', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        'sway-gentle': {
          '0%, 100%': { transform: 'rotate(-1.5deg) translateY(0px)' },
          '50%': { transform: 'rotate(1.5deg) translateY(-4px)' },
        },
        'shimmer-gold': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'slow-spin': 'slow-spin 16s linear infinite',
        'pulse-subtle': 'pulse-subtle 4.5s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'sway-gentle': 'sway-gentle 7s ease-in-out infinite',
        'shimmer-gold': 'shimmer-gold 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
