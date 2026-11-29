/**
 * ============================================================================
 * KONFIGURASI TERPUSAT UNDANGAN PERNIKAHAN DIGITAL
 * MUHAMAD RIZKY AFANDI & ANISA RIADY RAMADHAN
 * ============================================================================
 * Seluruh data pernikahan, foto, lokasi Google Maps, musik, dan rekening
 * dapat diubah melalui satu file ini tanpa harus mengedit komponen UI.
 */

export const weddingConfig = {
  // 1. Informasi Mempelai
  couple: {
    initials: 'R & R',
    groom: {
      roleLabel: 'THE GROOM',
      fullName: 'Muhamad Rizky Afandi',
      shortName: 'Rizky',
      photo: '/images/groom.jpg', // Ganti dengan '/images/groom.jpg'
      photoAlt: 'Potret Mempelai Pria — Muhamad Rizky Afandi',
    },
    bride: {
      roleLabel: 'THE BRIDE',
      fullName: 'Anisa Riady Ramadhan',
      shortName: 'Rama',
      photo: '/images/bride.jpg', // Ganti dengan '/images/bride.jpg'
      photoAlt: 'Potret Mempelai Wanita — Anisa Riady Ramadhan',
    },
  },

  // 2. Informasi Tanggal & Waktu Utama (Zona Waktu WIB / UTC+7)
  weddingDate: {
    fullDateLabel: 'Sabtu, 05 Desember 2026',
    shortDateLabel: '05 Desember 2026',
    numericDateLabel: '05 | 12 | 2026',
    // ISO 8601 dengan offset +07:00 (Asia/Jakarta - WIB)
    targetIsoWIB: '2026-12-05T09:00:00+07:00',
    endIsoWIB: '2026-12-05T17:00:00+07:00',
  },

  // 3. Visual Hero & Closing
  visuals: {
    heroPhoto: '/images/awal.jpg', // Ganti dengan '/images/hero-prewedding.jpg'
    closingPhoto: '/images/akhir.jpg', // Ganti dengan '/images/closing-prewedding.jpg'
  },

  // 4. Ayat Suci Al-Qur'an
  quranVerse: {
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ',
    surah: 'QS. Ar-Rum: 21',
    translation:
      '"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."',
  },

  // 5. Detail Acara & Lokasi Google Maps
  // Gunakan query pencarian berbasis alamat nyata (tanpa koordinat fiktif)
  // Anda dapat mengganti `mapsUrl` dengan tautan share Google Maps spesifik kapan saja.
  events: {
    generalAddress: 'Jl. Pesantren, Kelurahan Pematang Kapau, Pekanbaru.',
    akad: {
      id: 'akad-nikah',
      title: 'AKAD NIKAH',
      dayDate: 'Sabtu, 05 Desember 2026',
      time: '09.00 WIB',
      venue: 'Mesjid Paripurna Raudhatus Sholihin',
      address: 'Jl. Bukit Barisan, Kelurahan Pematang Kapau, Kecamatan Kulim, Pekanbaru',
      mapsUrl:
        'https://maps.app.goo.gl/48ikFrz6rkw2DbLB6',
      buttonText: 'LIHAT LOKASI',
    },
    mendoa: {
      id: 'acara-syukuran',
      title: 'SYUKURAN',
      dayDate: 'Sabtu, 05 Desember 2026',
      time: '11.00 WIB – Selesai',
      venue: 'Rumah',
      address: 'Jl. Pesantren, Kelurahan Pematang Kapau, Kecamatan Kulim, Pekanbaru.',
      mapsUrl:
        'https://maps.app.goo.gl/kXq61eF34HRxp9zq5',
      buttonText: 'LIHAT LOKASI',
    },
  },

  // 6. Galeri Foto Prewedding (Editorial Grid)
  // Ganti `src` dengan path foto asli Anda di dalam `public/images/gallery/`
  gallery: [
    {
      id: 1,
      src: '/images/gallery/prewedding-1.jpg',
      alt: 'Prewedding Muhamad Rizky Afandi & Anisa Riady Ramadhan — Potret 01',
      orientation: 'portrait',
      caption: 'Momen Kebersamaan 01',
    },
    {
      id: 2,
      src: '/images/gallery/prewedding-2.jpg',
      alt: 'Prewedding Muhamad Rizky Afandi & Anisa Riady Ramadhan — Potret 02',
      orientation: 'landscape',
      caption: 'Momen Kebersamaan 02',
    },
    {
      id: 3,
      src: '/images/gallery/prewedding-3.jpg',
      alt: 'Prewedding Muhamad Rizky Afandi & Anisa Riady Ramadhan — Potret 03',
      orientation: 'portrait',
      caption: 'Momen Kebersamaan 03',
    },
    {
      id: 4,
      src: '/images/gallery/prewedding-4.jpg',
      alt: 'Prewedding Muhamad Rizky Afandi & Anisa Riady Ramadhan — Potret 04',
      orientation: 'landscape',
      caption: 'Momen Kebersamaan 04',
    },
    {
      id: 5,
      src: '/images/gallery/prewedding-5.jpg',
      alt: 'Prewedding Muhamad Rizky Afandi & Anisa Riady Ramadhan — Potret 05',
      orientation: 'portrait',
      caption: 'Momen Kebersamaan 05',
    },
    {
      id: 6,
      src: '/images/gallery/prewedding-6.jpg',
      alt: 'Prewedding Muhamad Rizky Afandi & Anisa Riady Ramadhan — Potret 06',
      orientation: 'landscape',
      caption: 'Momen Kebersamaan 06',
    },
  ],

  // 7. Konfigurasi Wedding Gift (Rekening)
  // CATATAN: Hanya menggunakan satu rekening yaitu rekening mempelai wanita (Anisa Riady Ramadhan).
  // Ganti placeholder berikut dengan nama bank dan nomor rekening asli Anda.
  gift: {
    title: 'WEDDING GIFT',
    description:
      '"Doa restu Anda merupakan hadiah terindah bagi kami. Namun, apabila berkenan memberikan tanda kasih, dapat melalui informasi berikut."',
    accounts: [
      {
        id: 'rekening-mempelai-wanita',
        bankName: 'BANK MANDIRI',
        accountNumber: '1080029464717',
        accountHolder: 'ANISA RIADI RAMADHAN',
        isPlaceholder: true,
      },
    ],
  },

  // 8. Konfigurasi Musik Latar
  music: {
    title: 'Sinarengan',
    artist: 'Denny Caknan',
    src: '/audio/wedding-music.mp3',
    startTime: 21, // Mulai putar musik langsung dari detik ke-21 (skip intro)
  },

  // 9. Konfigurasi Personalisasi Tamu
  guestPersonalization: {
    queryParam: 'to',
    defaultGuestName: 'Bapak/Ibu/Saudara/i',
  },
};

