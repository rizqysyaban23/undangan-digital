# Panduan Penempatan File Musik Latar

Letakkan file audio MP3 resmi lagu **"Sinarengan — Denny Caknan"** di folder ini dengan nama file:

`public/audio/wedding-music.mp3`

Jika Anda memiliki file dengan nama lain, Anda juga dapat menyesuaikan path-nya di dalam file konfigurasi terpusat:
`src/config/weddingConfig.js` pada bagian `music.src`.

> Catatan: Apabila file `wedding-music.mp3` belum dimasukkan, pemutar musik memiliki synthesizer instrumental Jawa lembut (fallback Web Audio API) atau mode indikator agar tombol Play/Pause tetap berfungsi penuh tanpa menyebabkan error pada browser.

