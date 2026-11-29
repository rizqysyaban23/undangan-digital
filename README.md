# Undangan Pernikahan Digital — Muhamad Rizky Afandi & Anisa Riady Ramadhan

Website undangan pernikahan digital premium dengan konsep **"Javanese Heritage — Modern Romance" (Modern Traditional Javanese — Blue Elegant Wedding)**.

---

## 1. Struktur Project

```text
c:\xampp\htdocs\Undangan
├── public/
│   ├── audio/
│   │   ├── wedding-music.mp3          # Placeholder audio (Ganti dengan MP3 Sinarengan — Denny Caknan)
│   │   └── README-AUDIO.md            # Panduan penempatan file musik
│   ├── images/
│   │   ├── hero-prewedding.svg        # Placeholder foto utama Hero & Closing
│   │   ├── groom-placeholder.svg      # Placeholder foto Mempelai Pria
│   │   ├── bride-placeholder.svg      # Placeholder foto Mempelai Wanita
│   │   └── gallery/
│   │       ├── prewedding-1.svg       # Placeholder foto galeri 01 (Portrait)
│   │       ├── prewedding-2.svg       # Placeholder foto galeri 02 (Landscape)
│   │       ├── prewedding-3.svg       # Placeholder foto galeri 03 (Portrait)
│   │       ├── prewedding-4.svg       # Placeholder foto galeri 04 (Landscape)
│   │       ├── prewedding-5.svg       # Placeholder foto galeri 05 (Portrait)
│   │       └── prewedding-6.svg       # Placeholder foto galeri 06 (Landscape)
│   └── favicon.svg                    # Favicon monogram R & A
├── src/
│   ├── components/
│   │   ├── OpeningCover.jsx           # Section 01: Opening Cover + Personalisasi Tamu
│   │   ├── HeroSection.jsx            # Section 02: Hero / Main Cover
│   │   ├── QuranSection.jsx           # Section 03: Ayat Suci Al-Qur'an (QS. Ar-Rum: 21)
│   │   ├── CoupleSection.jsx          # Section 04: Profil Mempelai (Groom & Bride)
│   │   ├── CountdownSection.jsx       # Section 05: Countdown Real-Time (WIB)
│   │   ├── EventsSection.jsx          # Section 06: Detail Acara (Akad Nikah & Acara Mendo'a)
│   │   ├── GallerySection.jsx         # Section 07: Prewedding Gallery + Lightbox & Swipe
│   │   ├── GiftSection.jsx            # Section 08: Wedding Gift + Salin Nomor Rekening
│   │   ├── ClosingSection.jsx         # Section 09: Closing / Penutup
│   │   ├── Navbar.jsx                 # Navigasi R & A (Horizontal Desktop & Hamburger Mobile)
│   │   ├── AudioPlayer.jsx            # Kontrol Musik Latar Kanan Bawah
│   │   └── JavaneseOrnaments.jsx      # Ornamen SVG Melati, Pendopo, Kawung, dan Ukiran Sudut
│   ├── config/
│   │   └── weddingConfig.js           # Pusat konfigurasi data pernikahan, foto, lokasi, rekening, musik
│   ├── styles/
│   │   └── index.css                  # Tailwind CSS + Motif Batik Kawung & Parang Halus
│   ├── utils/
│   │   ├── guestPersonalization.js    # Pembaca parameter ?to= dengan URLSearchParams
│   │   └── useScrollReveal.js         # Hook animasi scroll reveal yang menghormati prefers-reduced-motion
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## 2. Cara Mengganti Foto Prewedding

1. Masukkan foto prewedding asli Anda ke dalam folder `public/images/` dan `public/images/gallery/`.
2. Buka file konfigurasi terpusat [`src/config/weddingConfig.js`](src/config/weddingConfig.js):
   - **Foto Mempelai Pria**: ubah `couple.groom.photo` menjadi `'/images/groom.jpg'`
   - **Foto Mempelai Wanita**: ubah `couple.bride.photo` menjadi `'/images/bride.jpg'`
   - **Foto Hero & Closing**: ubah `visuals.heroPhoto` dan `visuals.closingPhoto` menjadi `'/images/hero-prewedding.jpg'`
   - **Galeri Prewedding**: ubah daftar `gallery` (`src`) sesuai nama file foto Anda di `public/images/gallery/`.

---

## 3. Cara Memasukkan File Musik ("Sinarengan — Denny Caknan")

1. Siapkan file audio resmi lagu **Sinarengan — Denny Caknan** dalam format `.mp3`.
2. Simpan dan timpa ke lokasi:
   `public/audio/wedding-music.mp3`
3. Musik otomatis akan diputar ketika tamu menekan tombol **BUKA UNDANGAN** dan dapat dijeda/diputar kapan saja lewat tombol lingkaran di kanan bawah layar.

---

## 4. Cara Mengisi Informasi Rekening (Wedding Gift)

Buka [`src/config/weddingConfig.js`](src/config/weddingConfig.js) pada bagian `gift.accounts`:

```js
accounts: [
  {
    id: 'rekening-1',
    bankName: 'BANK BCA', // Isi nama bank asli
    accountNumber: '1234567890', // Isi nomor rekening asli
    accountHolder: 'Muhamad Rizky Afandi',
    isPlaceholder: false,
  },
]
```

---

## 5. Cara Membuat Link Personal untuk Setiap Tamu

Gunakan query parameter `?to=` pada URL undangan Anda:

- `https://domain-undangan.vercel.app/?to=Bapak%20Ahmad` → menampilkan **Bapak Ahmad**
- `https://domain-undangan.vercel.app/?to=Ibu%20Siti` → menampilkan **Ibu Siti**
- `https://domain-undangan.vercel.app/?to=Keluarga%20Budi` → menampilkan **Keluarga Budi**
- `https://domain-undangan.vercel.app/?to=Rizky%20dan%20Pasangan` → menampilkan **Rizky dan Pasangan**
- Tanpa parameter (`https://domain-undangan.vercel.app/`) → menampilkan default **Bapak/Ibu/Saudara/i**

