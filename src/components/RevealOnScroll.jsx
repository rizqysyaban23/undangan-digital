import React from 'react';
import { useScrollReveal } from '../utils/useScrollReveal';

/**
 * Komponen pembungkus animasi individual saat user scroll ke bawah.
 * Memastikan layout kartu, bingkai foto, dan setiap baris teks TIDAK muncul bersamaan,
 * melainkan muncul berurutan tepat saat user melihat/men-scroll ke bagian tersebut.
 *
 * variant:
 * - 'layout': untuk kartu / bingkai layout utama (muncul pertama saat tersentuh scroll)
 * - 'photo' : untuk bingkai foto kubah/galeri (zoom & unblur setelah layout mulai terlihat)
 * - 'text'  : untuk judul, ayat, nama, tanggal, tombol (muncul halus setelah layout/foto)
 */
export function RevealItem({
  children,
  variant = 'text', // 'layout' | 'photo' | 'text'
  delay = 0, // dalam milidetik (ms)
  threshold,
  rootMargin,
  enabled = true,
  className = '',
  as: Component = 'div',
  ...rest
}) {
  // Layout punya threshold lebih rendah agar kartu muncul duluan,
  // sedangkan teks di dalamnya punya margin sedikit lebih dalam + delay agar muncul setelah kartu terlihat.
  const effectiveThreshold =
    threshold !== undefined
      ? threshold
      : variant === 'layout'
      ? 0.12
      : variant === 'photo'
      ? 0.22
      : 0.25;

  const effectiveMargin =
    rootMargin !== undefined
      ? rootMargin
      : variant === 'layout'
      ? '0px 0px -6% 0px'
      : '0px 0px -12% 0px';

  const [ref, isVisible] = useScrollReveal(effectiveThreshold, enabled, effectiveMargin);

  const variantClass =
    variant === 'layout'
      ? 'reveal-layout-box'
      : variant === 'photo'
      ? 'reveal-photo-box'
      : 'reveal-text-box';

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: isVisible && delay > 0 ? `${delay}ms` : '0ms' }}
      className={`${variantClass} ${isVisible ? 'is-visible' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
