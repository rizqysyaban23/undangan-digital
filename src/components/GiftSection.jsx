import React, { useState } from 'react';
import { Copy, Check, Gift } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import {
  JavaneseCornerOrnament,
  JavaneseDivider,
} from './JavaneseOrnaments';
import { RevealItem } from './RevealOnScroll';

/**
 * SECTION 08 — WEDDING GIFT
 * - Hanya satu rekening yaitu rekening mempelai wanita (Anisa Riady Ramadhan).
 * - Animasi muncul berurutan saat di-scroll: Ikon -> Judul -> Deskripsi -> Layout Kartu -> Isi Rekening -> Tombol Salin.
 */
export default function GiftSection({ isOpened = true }) {
  const [copiedId, setCopiedId] = useState(null);
  const { title, description, accounts } = weddingConfig.gift;

  const handleCopyAccount = async (account) => {
    const textToCopy = account.accountNumber;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedId(account.id);
      setTimeout(() => {
        setCopiedId((current) => (current === account.id ? null : current));
      }, 2800);
    } catch {
      setCopiedId(account.id);
    }
  };

  return (
    <section
      id="gift"
      aria-label="Wedding Gift"
      className="relative py-20 px-5 sm:px-8 bg-light-blue-theme/55 bg-parang-subtle text-midnight-navy border-t border-antique-gold/35"
    >
      <div className="max-w-lg mx-auto text-center flex flex-col items-center">
        <RevealItem
          variant="text"
          delay={80}
          enabled={isOpened}
          className="w-12 h-12 rounded-full border border-antique-gold/75 bg-warm-white flex items-center justify-center mb-4 shadow-sm"
        >
          <Gift className="w-5 h-5 text-royal-blue" strokeWidth={1.5} />
        </RevealItem>

        <RevealItem
          as="h2"
          variant="text"
          delay={180}
          enabled={isOpened}
          className="font-royal text-2xl sm:text-3xl font-bold tracking-[0.18em] text-midnight-navy mb-4"
        >
          {title}
        </RevealItem>

        <RevealItem
          as="p"
          variant="text"
          delay={280}
          enabled={isOpened}
          className="font-editorial italic text-[15px] sm:text-base text-midnight-navy/85 leading-relaxed"
        >
          {description}
        </RevealItem>

        <RevealItem variant="text" delay={360} enabled={isOpened} className="w-full">
          <JavaneseDivider variant="light" className="my-7" />
        </RevealItem>

        {/* Kartu Rekening Tunggal Mempelai Wanita */}
        <div className="w-full flex flex-col gap-6 mt-1">
          {accounts.map((account) => {
            const isCopied = copiedId === account.id;

            return (
              <RevealItem
                key={account.id}
                variant="layout"
                enabled={isOpened}
                className="relative rounded-[2.25rem] bg-warm-white border border-antique-gold/60 p-7 sm:p-9 text-center flex flex-col items-center justify-between shadow-[0_14px_35px_rgba(35,74,120,0.1)] overflow-hidden"
              >
                <div className="absolute inset-2.5 rounded-[1.85rem] border border-traditional-blue/20 pointer-events-none" />
                <JavaneseCornerOrnament
                  position="top-left"
                  color="#315E8C"
                  secondaryColor="#9E8152"
                  className="absolute top-2.5 left-2.5 w-10 h-10"
                />
                <JavaneseCornerOrnament
                  position="top-right"
                  color="#315E8C"
                  secondaryColor="#9E8152"
                  className="absolute top-2.5 right-2.5 w-10 h-10"
                />
                <JavaneseCornerOrnament
                  position="bottom-left"
                  color="#315E8C"
                  secondaryColor="#9E8152"
                  className="absolute bottom-2.5 left-2.5 w-10 h-10"
                />
                <JavaneseCornerOrnament
                  position="bottom-right"
                  color="#315E8C"
                  secondaryColor="#9E8152"
                  className="absolute bottom-2.5 right-2.5 w-10 h-10"
                />

                <div className="relative z-10 w-full">
                  <RevealItem
                    as="p"
                    variant="text"
                    delay={160}
                    enabled={isOpened}
                    className="font-sans text-sm sm:text-base tracking-wider uppercase text-royal-blue font-semibold mb-3"
                  >
                    {account.bankName}
                  </RevealItem>

                  <RevealItem
                    variant="text"
                    delay={220}
                    enabled={isOpened}
                    className="w-12 h-[1px] bg-antique-gold/70 mx-auto mb-4"
                  />

                  <RevealItem
                    as="p"
                    variant="text"
                    delay={300}
                    enabled={isOpened}
                    className="font-sans text-2xl sm:text-3xl font-bold tracking-wide text-midnight-navy mb-2 select-all"
                  >
                    {account.accountNumber}
                  </RevealItem>

                  <RevealItem
                    as="p"
                    variant="text"
                    delay={380}
                    enabled={isOpened}
                    className="font-sans text-sm sm:text-base font-medium text-midnight-navy/85 mb-6"
                  >
                    a.n. {account.accountHolder}
                  </RevealItem>
                </div>

                <RevealItem
                  variant="text"
                  delay={460}
                  enabled={isOpened}
                  className="relative z-10 w-full flex flex-col items-center"
                >
                  <button
                    type="button"
                    onClick={() => handleCopyAccount(account)}
                    data-testid={`copy-btn-${account.id}`}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full border border-royal-blue bg-royal-blue text-warm-white font-sans font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 hover:bg-traditional-blue hover:border-traditional-blue shadow-[0_6px_20px_rgba(35,74,120,0.2)]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4 text-soft-blue" />
                        <span>BERHASIL DISALIN</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-soft-blue" />
                        <span>SALIN NOMOR REKENING</span>
                      </>
                    )}
                  </button>

                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-3 text-xs font-editorial italic text-royal-blue transition-opacity duration-300 ${
                      isCopied ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'
                    }`}
                  >
                    Nomor rekening telah disalin ke papan klip.
                  </div>
                </RevealItem>
              </RevealItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
