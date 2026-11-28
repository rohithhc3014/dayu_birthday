import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  left: string;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  sway: number;
}

export const RomanticEffects: React.FC = () => {
  const stars = useMemo<Particle[]>(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 98}%`,
        delay: (i * 0.43) % 5,
        duration: 2.6 + (i % 4) * 0.8,
        size: 2 + (i % 3) * 1.5,
        opacity: 0.35 + (i % 4) * 0.15,
        sway: (i * 29 + 7) % 95,
      })),
    []
  );

  const petals = useMemo<Particle[]>(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${(i * 41 + 5) % 96}%`,
        delay: (i * 1.1) % 10,
        duration: 11 + (i % 5) * 2.2,
        size: 10 + (i % 4) * 3,
        opacity: 0.45 + (i % 3) * 0.15,
        sway: (i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 12),
      })),
    []
  );

  const hearts = useMemo<Particle[]>(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${(i * 53 + 8) % 94}%`,
        delay: (i * 1.4) % 9,
        duration: 13 + (i % 4) * 2.5,
        size: 12 + (i % 3) * 5,
        opacity: 0.25 + (i % 3) * 0.12,
        sway: (i % 2 === 0 ? 1 : -1) * 18,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Twinkling stars & golden sparkles */}
      {stars.map((star) => (
        <motion.span
          key={`star-${star.id}`}
          className="absolute rounded-full"
          style={{
            left: star.left,
            top: `${star.sway}%`,
            width: star.size,
            height: star.size,
            background:
              star.id % 2 === 0
                ? 'radial-gradient(circle, #FFF9F5 0%, #E8C88F 70%, transparent 100%)'
                : 'radial-gradient(circle, #FFF9F5 0%, #F8C8DC 70%, transparent 100%)',
            boxShadow: '0 0 10px rgba(232, 200, 143, 0.7)',
          }}
          animate={{
            opacity: [0.15, star.opacity, 0.15],
            scale: [0.8, 1.35, 0.8],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Falling rose petals */}
      {petals.map((petal) => (
        <motion.div
          key={`petal-${petal.id}`}
          className="absolute -top-8"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.25,
            opacity: petal.opacity,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4],
            rotate: [0, 140, 280, 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg viewBox="0 0 24 30" className="h-full w-full drop-shadow">
            <path
              d="M12 2C18 6 22 13 19 21C16 27 8 28 5 22C2 16 6 6 12 2Z"
              fill={petal.id % 2 === 0 ? '#EFA8C8' : '#F8C8DC'}
            />
          </svg>
        </motion.div>
      ))}

      {/* Floating hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={`heart-${heart.id}`}
          className="absolute -bottom-8"
          style={{
            left: heart.left,
            width: heart.size,
            height: heart.size,
            opacity: heart.opacity,
          }}
          animate={{
            y: ['0vh', '-112vh'],
            x: [0, heart.sway, -heart.sway * 0.5, 0],
            scale: [0.85, 1.1, 0.9],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 24 24" className="h-full w-full">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={heart.id % 2 === 0 ? '#F8C8DC' : '#DCC6F5'}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
