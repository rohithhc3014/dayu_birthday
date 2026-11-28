import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

interface OpeningScreenProps {
  onOpen: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Romantic golden & blush confetti burst
    confetti({
      particleCount: 85,
      spread: 85,
      origin: { y: 0.58 },
      colors: ['#F8C8DC', '#EFA8C8', '#DCC6F5', '#E8C88F', '#FFF9F5'],
    });

    setTimeout(() => {
      onOpen();
    }, 1450);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden romantic-bg-gradient px-6 py-10 text-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      {/* Radial romantic aura */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(248,200,220,0.18)_0%,rgba(220,198,245,0.08)_40%,transparent_72%)]" />

      {/* Floating hearts burst when opening */}
      <AnimatePresence>
        {isOpening && (
          <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
            {Array.from({ length: 24 }).map((_, idx) => (
              <motion.div
                key={idx}
                initial={{
                  x: `${(idx * 17 + 10) % 90}vw`,
                  y: '75vh',
                  scale: 0.4,
                  opacity: 0,
                }}
                animate={{
                  y: '-15vh',
                  scale: [0.5, 1.25, 0.9],
                  opacity: [0, 1, 0],
                  rotate: (idx % 2 === 0 ? 1 : -1) * 35,
                }}
                transition={{
                  duration: 1.4 + (idx % 4) * 0.2,
                  delay: (idx % 6) * 0.06,
                  ease: 'easeOut',
                }}
                className="absolute"
              >
                <Heart
                  className="h-7 w-7 drop-shadow-[0_0_12px_rgba(248,200,220,0.9)]"
                  fill={idx % 2 === 0 ? '#F8C8DC' : '#E8C88F'}
                  color={idx % 2 === 0 ? '#EFA8C8' : '#E8C88F'}
                />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 flex max-w-xl flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/35 bg-[#FFF9F5]/10 px-4 py-1.5 text-xs tracking-[0.22em] uppercase text-[#E8C88F] backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{birthdayConfig.tagline}</span>
        </motion.div>

        <h1 className="font-display text-4xl font-bold tracking-wide text-[#FFF9F5] text-glow sm:text-5xl md:text-6xl">
          {birthdayConfig.openingScreen.greeting}
        </h1>

        <p className="font-romantic mt-4 text-xl italic text-[#F8C8DC] sm:text-2xl">
          {birthdayConfig.openingScreen.subtitle}
        </p>

        {/* Animated Glowing Envelope */}
        <motion.div
          onClick={handleOpenClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleOpenClick()}
          aria-label="Open birthday surprise envelope"
          className="group relative mt-10 mb-10 cursor-pointer select-none"
          animate={{ y: isOpening ? -10 : [0, -10, 0] }}
          transition={{
            y: isOpening
              ? { duration: 0.4 }
              : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          {/* Outer glow */}
          <div className="absolute -inset-6 rounded-3xl bg-gradient-to-r from-[#F8C8DC]/35 via-[#E8C88F]/30 to-[#DCC6F5]/35 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-75" />

          <div className="relative h-44 w-64 sm:h-52 sm:w-80">
            {/* Inner emerging letter card */}
            <motion.div
              initial={{ y: 0 }}
              animate={isOpening ? { y: -56, scale: 1.03 } : { y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="absolute inset-x-4 top-3 z-10 flex h-32 flex-col items-center justify-center rounded-xl border border-[#E8C88F]/50 bg-[#FFF9F5] px-4 text-[#30203F] shadow-xl"
            >
              <Heart className="mb-1 h-6 w-6 fill-[#EFA8C8] text-[#EFA8C8]" />
              <p className="font-display text-sm font-semibold sm:text-base">
                For My Favorite Person
              </p>
              <p className="font-romantic text-sm italic text-[#30203F]/75">
                {birthdayConfig.birthdayDisplayDate}
              </p>
            </motion.div>

            {/* Envelope back */}
            <div className="absolute inset-0 rounded-2xl border border-[#E8C88F]/45 bg-gradient-to-br from-[#F8C8DC] via-[#EFA8C8] to-[#DCC6F5] shadow-[0_20px_50px_rgba(15,6,24,0.6)]" />

            {/* Envelope top flap */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
              className="absolute inset-x-0 top-0 z-20 h-28 sm:h-32"
            >
              <svg viewBox="0 0 320 130" className="h-full w-full drop-shadow-md">
                <path
                  d="M0,12 Q0,0 12,0 L308,0 Q320,0 320,12 L160,122 Z"
                  fill="url(#flapGrad)"
                />
                <defs>
                  <linearGradient id="flapGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFF9F5" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#F8C8DC" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Envelope front pocket */}
            <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl">
              <svg viewBox="0 0 320 208" className="h-full w-full">
                <path
                  d="M0,36 L160,136 L320,36 L320,208 L0,208 Z"
                  fill="url(#pocketGrad)"
                  opacity="0.95"
                />
                <defs>
                  <linearGradient id="pocketGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F8C8DC" />
                    <stop offset="55%" stopColor="#EFA8C8" />
                    <stop offset="100%" stopColor="#DCC6F5" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Wax Heart Seal */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0, opacity: 0 }
                  : { scale: [1, 1.08, 1] }
              }
              transition={{
                duration: isOpening ? 0.3 : 2.2,
                repeat: isOpening ? 0 : Infinity,
              }}
              className="absolute left-1/2 top-[54%] z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFF9F5]/80 bg-gradient-to-br from-[#E8C88F] to-[#EFA8C8] shadow-lg"
            >
              <Heart className="h-5 w-5 fill-[#FFF9F5] text-[#FFF9F5]" />
            </motion.div>
          </div>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleOpenClick}
          disabled={isOpening}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="animate-pulse-glow inline-flex items-center gap-3 rounded-full border border-[#E8C88F]/70 bg-gradient-to-r from-[#EFA8C8] via-[#F8C8DC] to-[#E8C88F] px-8 py-4 text-sm font-semibold tracking-wider text-[#30203F] shadow-xl transition-all hover:brightness-105 disabled:opacity-75 sm:text-base cursor-pointer"
        >
          <span>{birthdayConfig.openingScreen.buttonText}</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
