import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

interface FinalCelebrationProps {
  onReplay: () => void;
}

export const FinalCelebration: React.FC<FinalCelebrationProps> = ({ onReplay }) => {
  const launchFinaleFireworks = () => {
    const colors = ['#F8C8DC', '#EFA8C8', '#DCC6F5', '#E8C88F', '#FFF9F5'];
    confetti({
      particleCount: 110,
      spread: 100,
      origin: { y: 0.65 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 75,
        angle: 60,
        spread: 70,
        origin: { x: 0.1, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 75,
        angle: 120,
        spread: 70,
        origin: { x: 0.9, y: 0.7 },
        colors,
      });
    }, 350);
  };

  return (
    <section
      id="finale"
      className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center sm:px-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(232,200,143,0.18)_0%,rgba(239,168,200,0.12)_45%,transparent_75%)]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85 }}
        onViewportEnter={launchFinaleFireworks}
        className="glass-card relative z-10 mx-auto flex max-w-3xl flex-col items-center rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16"
      >
        {/* Heartbeat Icon */}
        <motion.div
          animate={{ scale: [1, 1.22, 1, 1.15, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#E8C88F]/60 bg-gradient-to-br from-[#F8C8DC]/30 to-[#E8C88F]/25 shadow-[0_0_30px_rgba(248,200,220,0.55)]"
        >
          <Heart className="h-8 w-8 fill-[#EFA8C8] text-[#FFF9F5]" />
        </motion.div>

        <h2 className="font-display text-3xl font-bold leading-tight tracking-wide text-gold-gradient text-glow sm:text-5xl">
          <span className="block">{birthdayConfig.finalCelebration.headingLine1}</span>
          <span className="mt-1 block">{birthdayConfig.finalCelebration.headingLine2}</span>
        </h2>

        <p className="font-romantic mt-7 whitespace-pre-line text-xl italic leading-relaxed text-[#FFF9F5]/95 sm:text-2xl">
          {birthdayConfig.finalCelebration.message}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={launchFinaleFireworks}
            className="inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/60 bg-[#FFF9F5]/10 px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#E8C88F] transition hover:bg-[#FFF9F5]/20 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Launch Fireworks</span>
          </button>

          <motion.button
            type="button"
            onClick={onReplay}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="animate-pulse-glow inline-flex items-center gap-2.5 rounded-full border border-[#E8C88F]/70 bg-gradient-to-r from-[#EFA8C8] via-[#F8C8DC] to-[#E8C88F] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#30203F] shadow-xl cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{birthdayConfig.finalCelebration.buttonText}</span>
          </motion.button>
        </div>
      </motion.div>

      <footer className="relative z-10 mt-12 text-xs tracking-[0.2em] uppercase text-[#F8C8DC]/65">
        {birthdayConfig.websiteTitle} • {birthdayConfig.birthdayDisplayDate}
      </footer>
    </section>
  );
};
