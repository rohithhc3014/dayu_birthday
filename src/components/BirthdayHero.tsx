import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CalendarHeart, ChevronDown, PartyPopper, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  mode: 'countdown' | 'today' | 'after';
}

function getBirthdayStatus(): TimeLeft {
  const now = new Date();
  const targetStart = new Date(birthdayConfig.birthdayDateISO);
  const targetEnd = new Date(targetStart);
  targetEnd.setDate(targetEnd.getDate() + 1);

  if (now >= targetStart && now < targetEnd) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, mode: 'today' };
  }

  if (now >= targetEnd) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, mode: 'after' };
  }

  const diff = targetStart.getTime() - now.getTime();
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    mode: 'countdown',
  };
}

export const BirthdayHero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getBirthdayStatus());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getBirthdayStatus());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const launchCelebrationFireworks = () => {
    const colors = ['#F8C8DC', '#EFA8C8', '#DCC6F5', '#E8C88F', '#FFF9F5'];
    confetti({
      particleCount: 70,
      angle: 60,
      spread: 60,
      origin: { x: 0.1, y: 0.65 },
      colors,
    });
    confetti({
      particleCount: 70,
      angle: 120,
      spread: 60,
      origin: { x: 0.9, y: 0.65 },
      colors,
    });
  };

  useEffect(() => {
    if (timeLeft.mode === 'today') {
      launchCelebrationFireworks();
    }
  }, [timeLeft.mode]);

  const balloons = [
    { left: '6%', color: '#F8C8DC', delay: 0, size: 'h-16 w-12' },
    { left: '16%', color: '#DCC6F5', delay: 0.9, size: 'h-14 w-11' },
    { left: '82%', color: '#E8C88F', delay: 0.4, size: 'h-16 w-12' },
    { left: '91%', color: '#EFA8C8', delay: 1.3, size: 'h-14 w-11' },
  ];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-16 text-center sm:px-6"
    >
      {/* Floating Balloons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {balloons.map((b, i) => (
          <motion.div
            key={i}
            className="absolute top-12 hidden sm:block"
            style={{ left: b.left }}
            animate={{ y: [0, -22, 0], rotate: [-3, 3, -3] }}
            transition={{
              duration: 5 + i * 0.7,
              delay: b.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className={`relative ${b.size}`}>
              <div
                className="h-full w-full rounded-full shadow-lg"
                style={{
                  background: `radial-gradient(circle at 30% 30%, #FFF9F5, ${b.color})`,
                  opacity: 0.85,
                }}
              />
              <div className="mx-auto h-16 w-px bg-[#E8C88F]/50" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center"
      >
        {/* Date Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/45 bg-[#FFF9F5]/10 px-5 py-2 text-xs font-medium tracking-[0.25em] text-[#E8C88F] backdrop-blur-md sm:text-sm">
          <CalendarHeart className="h-4 w-4 text-[#F8C8DC]" />
          <span>{birthdayConfig.birthdayDisplayDate}</span>
        </div>

        {/* Animated Mini Hero Birthday Cake */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-6"
        >
          <svg
            viewBox="0 0 120 110"
            className="h-24 w-24 drop-shadow-[0_10px_25px_rgba(248,200,220,0.45)] sm:h-28 sm:w-28"
          >
            {/* Candles */}
            {[42, 60, 78].map((x, idx) => (
              <g key={x}>
                <rect x={x - 3} y="24" width="6" height="20" rx="3" fill="#FFF9F5" />
                <motion.ellipse
                  cx={x}
                  cy="17"
                  rx="4"
                  ry="6.5"
                  fill="#E8C88F"
                  animate={{ scaleY: [1, 1.2, 0.95, 1], opacity: [0.9, 1, 0.85, 1] }}
                  transition={{ duration: 0.8 + idx * 0.15, repeat: Infinity }}
                />
              </g>
            ))}
            {/* Top tier */}
            <rect x="26" y="44" width="68" height="24" rx="10" fill="#F8C8DC" />
            <path
              d="M26 52 Q36 60 46 52 T66 52 T86 52 L94 52 L94 46 Q94 44 84 44 L36 44 Q26 44 26 46 Z"
              fill="#FFF9F5"
            />
            {/* Bottom tier */}
            <rect x="16" y="66" width="88" height="28" rx="12" fill="#EFA8C8" />
            <rect x="10" y="94" width="100" height="8" rx="4" fill="#E8C88F" />
          </svg>
        </motion.div>

        <h1 className="font-display text-4xl font-bold leading-tight tracking-wide text-gold-gradient text-glow sm:text-6xl md:text-7xl">
          <span className="block">{birthdayConfig.hero.headlineLine1}</span>
          <span className="mt-1 block">{birthdayConfig.hero.headlineLine2}</span>
        </h1>

        <p className="font-romantic mt-5 max-w-2xl text-xl italic leading-relaxed text-[#FFF9F5]/90 sm:text-2xl">
          {birthdayConfig.hero.subtitle}
        </p>

        {/* Countdown or Celebration Mode */}
        <div className="mt-9 w-full max-w-2xl">
          {timeLeft.mode === 'countdown' ? (
            <div className="glass-card rounded-3xl p-5 sm:p-7">
              <p className="mb-4 flex items-center justify-center gap-2 text-xs font-medium tracking-[0.22em] uppercase text-[#E8C88F]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Counting Down to 30 November 2026</span>
                <Sparkles className="h-3.5 w-3.5" />
              </p>
              <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
                {[
                  { label: 'Days', value: timeLeft.days },
                  { label: 'Hours', value: timeLeft.hours },
                  { label: 'Minutes', value: timeLeft.minutes },
                  { label: 'Seconds', value: timeLeft.seconds },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#FFF9F5]/15 bg-[#30203F]/65 px-2 py-3 sm:py-4"
                  >
                    <div className="font-display text-2xl font-bold text-[#FFF9F5] sm:text-4xl">
                      {String(item.value).padStart(2, '0')}
                    </div>
                    <div className="mt-1 text-[10px] tracking-[0.18em] uppercase text-[#F8C8DC] sm:text-xs">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8C88F]/20 px-4 py-1.5 text-sm font-semibold text-[#E8C88F]">
                <PartyPopper className="h-4 w-4" />
                <span>
                  {timeLeft.mode === 'today'
                    ? birthdayConfig.hero.celebrationBadge
                    : birthdayConfig.hero.afterBirthdayBadge}
                </span>
              </div>
              <p className="mt-3 font-romantic text-xl italic text-[#FFF9F5]">
                {timeLeft.mode === 'today'
                  ? 'Happy Birthday, Dayuu! Wishing you the brightest, happiest day ever! 🎉❤️'
                  : 'Every day is worth celebrating you, Dayuu. Happy Birthday forever! ❤️'}
              </p>
              <button
                type="button"
                onClick={launchCelebrationFireworks}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/60 bg-[#EFA8C8]/25 px-5 py-2 text-xs font-semibold tracking-wider uppercase text-[#FFF9F5] transition hover:bg-[#EFA8C8]/40 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E8C88F]" />
                <span>Celebrate With Fireworks</span>
              </button>
            </motion.div>
          )}
        </div>

        {/* Quick Navigation Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {[
            { label: '30 Photos', href: '#gallery' },
            { label: 'Love Letter', href: '#love-letter' },
            { label: 'Our Story', href: '#timeline' },
            { label: 'Make a Wish', href: '#cake' },
            { label: 'Secret Gift', href: '#secret-gift' },
            { label: '10 Reasons', href: '#reasons' },
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="rounded-full border border-[#FFF9F5]/20 bg-[#FFF9F5]/10 px-4 py-1.5 text-xs font-medium text-[#FFF9F5] backdrop-blur-md transition hover:border-[#E8C88F]/60 hover:bg-[#F8C8DC]/20"
            >
              {nav.label}
            </a>
          ))}
        </div>

        <a
          href="#gallery"
          aria-label="Scroll to photo gallery"
          className="mt-10 inline-flex flex-col items-center gap-1 text-xs tracking-[0.2em] uppercase text-[#F8C8DC]/80 transition hover:text-[#FFF9F5]"
        >
          <span>Begin The Journey</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};
