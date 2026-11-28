import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MailOpen, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

export const LoveLetter: React.FC = () => {
  const fullText = birthdayConfig.loveLetter.message;
  const [isOpen, setIsOpen] = useState(false);
  const [displayedLength, setDisplayedLength] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    if (displayedLength >= fullText.length) return;

    const timer = setTimeout(() => {
      setDisplayedLength((prev) => Math.min(prev + 2, fullText.length));
    }, 24);

    return () => clearTimeout(timer);
  }, [isOpen, displayedLength, fullText.length]);

  const handleOpenHeart = () => {
    setIsOpen(true);
    setDisplayedLength(0);
  };

  const handleRevealAll = () => {
    setDisplayedLength(fullText.length);
  };

  const isTypingDone = displayedLength >= fullText.length;

  return (
    <section id="love-letter" className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/40 bg-[#FFF9F5]/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-[#E8C88F]">
          <Sparkles className="h-3.5 w-3.5 text-[#F8C8DC]" />
          <span>Words From The Soul</span>
        </div>

        <h2 className="font-display text-3xl font-bold text-[#FFF9F5] text-glow sm:text-5xl">
          {birthdayConfig.loveLetter.heading}
        </h2>
      </motion.div>

      <div className="mt-12 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, y: -16 }}
              transition={{ duration: 0.5 }}
              className="glass-card flex w-full max-w-xl flex-col items-center rounded-3xl p-8 text-center sm:p-12"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative mb-8 flex h-36 w-56 items-center justify-center rounded-2xl border border-[#E8C88F]/50 bg-gradient-to-br from-[#F8C8DC] via-[#EFA8C8] to-[#DCC6F5] shadow-[0_18px_40px_rgba(12,5,20,0.45)]"
              >
                <div className="absolute inset-x-0 top-0 h-1/2 border-b border-[#FFF9F5]/45 bg-[#FFF9F5]/20 rounded-t-2xl" />
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FFF9F5] bg-[#E8C88F] shadow-md">
                  <Heart className="h-5 w-5 fill-[#FFF9F5] text-[#FFF9F5]" />
                </div>
              </motion.div>

              <p className="font-romantic mb-6 text-xl italic text-[#FFF9F5]/90">
                A sealed letter waiting just for you, Dayuu.
              </p>

              <motion.button
                type="button"
                onClick={handleOpenHeart}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="animate-pulse-glow inline-flex items-center gap-2.5 rounded-full border border-[#E8C88F]/70 bg-gradient-to-r from-[#EFA8C8] via-[#F8C8DC] to-[#E8C88F] px-8 py-3.5 text-sm font-semibold tracking-wider text-[#30203F] shadow-xl cursor-pointer"
              >
                <MailOpen className="h-4 w-4" />
                <span>{birthdayConfig.loveLetter.buttonText}</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 24, rotateX: -12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E8C88F]/60 bg-[#FFF9F5] p-7 text-[#30203F] shadow-[0_25px_70px_rgba(12,5,20,0.6)] sm:p-12"
            >
              {/* Decorative golden border inside letter */}
              <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#E8C88F]/35" />

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between border-b border-[#EFA8C8]/30 pb-4">
                  <span className="font-display text-lg font-semibold text-[#30203F]">
                    To My Dearest Dayuu
                  </span>
                  <Heart className="h-5 w-5 fill-[#EFA8C8] text-[#EFA8C8]" />
                </div>

                <div className="font-romantic min-h-[260px] whitespace-pre-line text-xl leading-relaxed text-[#30203F]/90 sm:text-2xl">
                  {fullText.slice(0, displayedLength)}
                  {!isTypingDone && (
                    <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-[#EFA8C8] align-middle" />
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFA8C8]/30 pt-4">
                  <span className="text-xs tracking-[0.2em] uppercase text-[#30203F]/55">
                    {birthdayConfig.birthdayDisplayDate}
                  </span>
                  {!isTypingDone ? (
                    <button
                      type="button"
                      onClick={handleRevealAll}
                      className="rounded-full bg-[#30203F]/10 px-4 py-1.5 text-xs font-medium text-[#30203F] transition hover:bg-[#EFA8C8]/30 cursor-pointer"
                    >
                      Show Full Letter
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleOpenHeart}
                      className="rounded-full bg-[#30203F]/10 px-4 py-1.5 text-xs font-medium text-[#30203F] transition hover:bg-[#EFA8C8]/30 cursor-pointer"
                    >
                      Replay Letter ✨
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
