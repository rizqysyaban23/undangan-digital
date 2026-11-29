import { useEffect, useRef, useState } from 'react';

/**
 * Hook useScrollReveal:
 * Memicu animasi hanya ketika elemen tersebut benar-benar masuk ke area pandang
 * saat user melakukan scroll ke bawah (bukan sekaligus seluruh halaman).
 */
export function useScrollReveal(threshold = 0.2, enabled = true, rootMargin = '0px 0px -10% 0px') {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setIsVisible(false);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.92) {
          // Reset hanya jika elemen berada di bawah viewport supaya saat di-scroll ke bawah muncul kembali
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, enabled, rootMargin]);

  return [ref, isVisible];
}
