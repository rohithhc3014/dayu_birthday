import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

const INITIAL_CANDLES = [true, true, true, true, true];

export const BirthdayCake: React.FC = () => {
  const [litCandles, setLitCandles] = useState<boolean[]>(INITIAL_CANDLES);
  const allOut = litCandles.every((lit) => !lit);

  const triggerWishCelebration = () => {
    const colors = ['#F8C8DC', '#EFA8C8', '#DCC6F5', '#E8C88F', '#FFF9F5'];
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 65,
        angle: 60,
        spread: 60,
        origin: { x: 0.15, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 65,
        angle: 120,
        spread: 60,
        origin: { x: 0.85, y: 0.65 },
        colors,
      });
    }, 300);
  };

  const extinguishCandle = (index: number) => {
    if (!litCandles[index]) return;
    const next = litCandles.map((val, i) => (i === index ? false : val));
    setLitCandles(next);
    if (next.every((lit) => !lit)) {
      triggerWishCelebration();
    }
  };

  const blowAllCandles = () => {
    if (allOut) return;
    setLitCandles([false, false, false, false, false]);
    triggerWishCelebration();
  };

  const relightCandles = () => {
    setLitCandles(INITIAL_CANDLES);
  };

  return (
    <section id="cake" className="relative z-10 mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/40 bg-[#FFF9F5]/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-[#E8C88F]">
          <Sparkles className="h-3.5 w-3.5 text-[#F8C8DC]" />
          <span>Birthday Wish</span>
        </div>

        <h2 className="font-display text-3xl font-bold text-[#FFF9F5] text-glow sm:text-5xl">
          {birthdayConfig.cake.heading}
        </h2>
        <p className="font-romantic mt-3 text-lg italic text-[#F8C8DC] sm:text-xl">
          {birthdayConfig.cake.instruction}
        </p>
      </motion.div>

      <div className="glass-card mt-10 flex flex-col items-center rounded-3xl px-6 py-10 text-center sm:p-12">
        {/* Interactive Candles Row */}
        <div className="relative flex items-end justify-center gap-5 sm:gap-8">
          {litCandles.map((isLit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => extinguishCandle(idx)}
              aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
              className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
            >
              {/* Flame or Smoke */}
              <div className="relative flex h-12 w-8 items-end justify-center">
                {isLit ? (
                  <motion.div
                    animate={{
                      scaleY: [1, 1.18, 0.94, 1.08, 1],
                      rotate: [-2, 3, -3, 2, 0],
                    }}
                    transition={{
                      duration: 0.9 + idx * 0.12,
                      repeat: Infinity,
                    }}
                    className="relative flex items-center justify-center"
                  >
                    <div className="absolute h-9 w-9 rounded-full bg-[#E8C88F]/45 blur-md" />
                    <Flame className="relative h-8 w-8 fill-[#E8C88F] text-[#FFF9F5] drop-shadow-[0_0_12px_rgba(232,200,143,0.95)] transition-transform group-hover:scale-110" />
                  </motion.div>
                ) : (
                  /* Rising smoke wisps */
                  <motion.div
                    initial={{ opacity: 0.8, y: 0, scale: 0.6 }}
                    animate={{ opacity: [0.75, 0.4, 0], y: -32, scale: 1.5, x: [0, 6, -4] }}
                    transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.6 }}
                    className="h-5 w-3 rounded-full bg-[#FFF9F5]/45 blur-[3px]"
                  />
                )}
              </div>

              {/* Candle Stick */}
              <div
                className="h-14 w-3.5 rounded-t-md border border-[#FFF9F5]/40 shadow-md sm:h-16 sm:w-4"
                style={{
                  background:
                    idx % 2 === 0
                      ? 'linear-gradient(180deg, #FFF9F5, #F8C8DC)'
                      : 'linear-gradient(180deg, #FFF9F5, #DCC6F5)',
                }}
              />
            </button>
          ))}
        </div>

        {/* Multi-Tier Romantic Cake */}
        <div className="relative -mt-1 flex flex-col items-center">
          {/* Top Tier */}
          <div className="relative h-14 w-52 overflow-hidden rounded-t-2xl border-t-4 border-[#FFF9F5] bg-gradient-to-b from-[#F8C8DC] to-[#EFA8C8] shadow-lg sm:w-64">
            <div className="absolute inset-x-0 top-0 flex justify-around">
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="h-4 w-6 rounded-b-full bg-[#FFF9F5]/95"
                />
              ))}
            </div>
          </div>

          {/* Bottom Tier */}
          <div className="relative h-20 w-68 overflow-hidden rounded-t-xl rounded-b-lg border-t-4 border-[#FFF9F5]/90 bg-gradient-to-b from-[#EFA8C8] via-[#e28eb5] to-[#c9739c] shadow-2xl sm:w-84">
            <div className="absolute inset-x-0 top-0 flex justify-around">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="h-4 w-7 rounded-b-full bg-[#FFF9F5]/90"
                />
              ))}
            </div>
            <div className="flex h-full items-center justify-center pt-3">
              <span className="font-display text-sm font-semibold tracking-[0.2em] text-[#FFF9F5] drop-shadow">
                DAYUU ❤️
              </span>
            </div>
          </div>

          {/* Golden Cake Stand */}
          <div className="h-3.5 w-76 rounded-full bg-gradient-to-r from-[#E8C88F] via-[#FFF9F5] to-[#E8C88F] shadow-xl sm:w-96" />
          <div className="h-4 w-24 rounded-b-xl bg-[#E8C88F]/80" />
        </div>

        {/* Action & Wish Reveal */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <AnimatePresence mode="wait">
            {!allOut ? (
              <motion.div
                key="blow-controls"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-3"
              >
                <p className="text-xs text-[#FFF9F5]/70">
                  {litCandles.filter(Boolean).length} of {litCandles.length} candles glowing
                </p>
                <button
                  type="button"
                  onClick={blowAllCandles}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/60 bg-gradient-to-r from-[#F8C8DC] to-[#E8C88F] px-6 py-2.5 text-sm font-semibold text-[#30203F] shadow-lg transition hover:scale-105 cursor-pointer"
                >
                  <Wind className="h-4 w-4" />
                  <span>Blow Out All Candles</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="wish-revealed"
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center gap-4"
              >
                <p className="font-display text-2xl font-bold text-gold-gradient text-glow sm:text-3xl">
                  {birthdayConfig.cake.wishReveal}
                </p>
                <button
                  type="button"
                  onClick={relightCandles}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FFF9F5]/25 bg-[#FFF9F5]/10 px-5 py-2 text-xs font-medium text-[#FFF9F5] transition hover:bg-[#FFF9F5]/20 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Relight Candles</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
