import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Heart, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

export const SurpriseGift: React.FC = () => {
  const [stage, setStage] = useState<'closed' | 'shaking' | 'opened'>('closed');

  const handleUnwrap = () => {
    if (stage !== 'closed') return;
    setStage('shaking');

    setTimeout(() => {
      setStage('opened');
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.65 },
        colors: ['#F8C8DC', '#EFA8C8', '#DCC6F5', '#E8C88F', '#FFF9F5'],
      });
    }, 750);
  };

  return (
    <section id="secret-gift" className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/40 bg-[#FFF9F5]/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-[#E8C88F]">
          <Gift className="h-3.5 w-3.5 text-[#F8C8DC]" />
          <span>Just For You</span>
        </div>
        <h2 className="font-display text-3xl font-bold text-[#FFF9F5] text-glow sm:text-5xl">
          {birthdayConfig.secretGift.heading}
        </h2>
      </motion.div>

      <div className="glass-card relative mt-10 flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-3xl p-8 text-center sm:p-12">
        <AnimatePresence mode="wait">
          {stage !== 'opened' ? (
            <motion.div
              key="gift-box"
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center"
            >
              {/* Animated Pink Gift Box with Golden Ribbon */}
              <motion.div
                onClick={handleUnwrap}
                animate={
                  stage === 'shaking'
                    ? {
                        rotate: [0, -7, 7, -7, 7, -4, 4, 0],
                        scale: [1, 1.06, 1.06, 1],
                      }
                    : { y: [0, -8, 0] }
                }
                transition={
                  stage === 'shaking'
                    ? { duration: 0.7 }
                    : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative mb-9 cursor-pointer select-none"
              >
                <div className="absolute -inset-5 rounded-full bg-[#F8C8DC]/25 blur-2xl" />

                {/* Ribbon Bow */}
                <motion.div
                  animate={
                    stage === 'shaking' ? { scale: 1.25, opacity: 0.3 } : { scale: 1, opacity: 1 }
                  }
                  className="relative z-20 mx-auto -mb-2 flex w-24 justify-center"
                >
                  <div className="h-8 w-10 -rotate-12 rounded-full border-4 border-[#E8C88F] bg-[#E8C88F]/25" />
                  <div className="h-8 w-10 rotate-12 rounded-full border-4 border-[#E8C88F] bg-[#E8C88F]/25" />
                </motion.div>

                {/* Gift Lid */}
                <div className="relative z-10 h-9 w-48 rounded-xl border border-[#FFF9F5]/40 bg-gradient-to-r from-[#F8C8DC] via-[#EFA8C8] to-[#F8C8DC] shadow-lg sm:w-56">
                  <div className="mx-auto h-full w-7 bg-gradient-to-b from-[#E8C88F] to-[#d4af6e]" />
                </div>

                {/* Gift Base */}
                <div className="relative mx-auto h-32 w-44 rounded-b-2xl border-x border-b border-[#FFF9F5]/35 bg-gradient-to-br from-[#EFA8C8] to-[#d985ad] shadow-2xl sm:h-36 sm:w-52">
                  <div className="mx-auto h-full w-7 bg-gradient-to-b from-[#E8C88F] to-[#c9a35f]" />
                  <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-gradient-to-r from-[#E8C88F]/90 via-[#FFF9F5]/65 to-[#E8C88F]/90" />
                </div>
              </motion.div>

              <motion.button
                type="button"
                onClick={handleUnwrap}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="animate-pulse-glow inline-flex items-center gap-2.5 rounded-full border border-[#E8C88F]/70 bg-gradient-to-r from-[#EFA8C8] via-[#F8C8DC] to-[#E8C88F] px-8 py-3.5 text-sm font-semibold tracking-wider text-[#30203F] shadow-xl cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>{birthdayConfig.secretGift.buttonText}</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="gift-revealed"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative max-w-2xl"
            >
              {/* Floating hearts celebration */}
              <div className="mb-5 flex justify-center gap-3">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -8, 0], scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
                  >
                    <Heart className="h-7 w-7 fill-[#F8C8DC] text-[#EFA8C8] drop-shadow" />
                  </motion.div>
                ))}
              </div>

              <p className="font-romantic whitespace-pre-line text-2xl italic leading-relaxed text-[#FFF9F5] sm:text-3xl">
                {birthdayConfig.secretGift.message}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
