import { weddingConfig } from '../config/weddingConfig.js';

/**
 * Membaca dan memvalidasi parameter `to` dari URL menggunakan URLSearchParams.
 * - Aman dari XSS (hanya merender teks murni di React, membersihkan karakter kontrol).
 * - Mendukung spasi (%20 atau +), tanda baca, dan karakter nama Indonesia.
 * - Mengembalikan default "Bapak/Ibu/Saudara/i" jika tidak tersedia atau kosong.
 */
export function getGuestNameFromUrl(searchString = typeof window !== 'undefined' ? window.location.search : '') {
  const { queryParam, defaultGuestName } = weddingConfig.guestPersonalization;

  if (!searchString) {
    return defaultGuestName;
  }

  try {
    const params = new URLSearchParams(searchString);
    const rawValue = params.get(queryParam);

    if (!rawValue) {
      return defaultGuestName;
    }

    // URLSearchParams.get() sudah otomatis melakukan decodeURIComponent,
    // namun kita rapikan spasi berlebih dan karakter kontrol tak terlihat.
    const cleaned = rawValue
      .replace(/[\u0000-\u001F\u007F]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleaned) {
      return defaultGuestName;
    }

    // Batasi panjang maksimal yang wajar agar tata letak tetap elegan
    return cleaned.slice(0, 100);
  } catch {
    return defaultGuestName;
  }
}
