import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';

export const ReasonsCards: React.FC = () => {
  const [revealedIds, setRevealedIds] = useState<number[]>([]);

  const toggleCard = (id: number) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const revealAll = () => {
    setRevealedIds(birthdayConfig.reasons.map((r) => r.id));
  };

  return (
    <section id="reasons" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/40 bg-[#FFF9F5]/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-[#E8C88F]">
          <Heart className="h-3.5 w-3.5 fill-[#F8C8DC] text-[#F8C8DC]" />
          <span>From #1 To #10</span>
        </div>

        <h2 className="font-display text-3xl font-bold text-[#FFF9F5] text-glow sm:text-5xl">
          {birthdayConfig.reasonsHeading}
        </h2>
        <p className="font-romantic mt-3 text-lg italic text-[#F8C8DC] sm:text-xl">
          Tap each card to reveal a reason why you mean the world to me.
        </p>

        {revealedIds.length < birthdayConfig.reasons.length && (
          <button
            type="button"
            onClick={revealAll}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/45 bg-[#FFF9F5]/10 px-5 py-2 text-xs font-medium tracking-wider uppercase text-[#E8C88F] transition hover:bg-[#EFA8C8]/25 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Reveal All Reasons</span>
          </button>
        )}
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {birthdayConfig.reasons.map((reason, index) => {
          const isRevealed = revealedIds.includes(reason.id);

          return (
            <motion.button
              key={reason.id}
              type="button"
              onClick={() => toggleCard(reason.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className={`group relative flex min-h-[210px] flex-col items-center justify-center rounded-3xl p-6 text-center transition-all duration-300 cursor-pointer ${
                isRevealed
                  ? 'border border-[#E8C88F]/65 bg-gradient-to-br from-[#FFF9F5] to-[#F8C8DC]/90 text-[#30203F] shadow-[0_18px_40px_rgba(248,200,220,0.3)]'
                  : 'glass-card text-[#FFF9F5] hover:border-[#F8C8DC]/60'
              }`}
            >
              <span
                className={`mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                  isRevealed
                    ? 'bg-[#30203F] text-[#E8C88F]'
                    : 'bg-[#E8C88F]/20 text-[#E8C88F]'
                }`}
              >
                {reason.id}
              </span>

              {!isRevealed ? (
                <div className="flex flex-col items-center gap-2">
                  <span className="text-3xl">{reason.emoji}</span>
                  <h3 className="font-display text-lg font-semibold text-[#FFF9F5]">
                    {reason.title}
                  </h3>
                  <span className="mt-1 text-[11px] tracking-widest uppercase text-[#F8C8DC]/80">
                    Tap to reveal
                  </span>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-2"
                >
                  <h3 className="font-display text-base font-bold text-[#30203F]">
                    {reason.title}
                  </h3>
                  <p className="font-romantic text-base font-medium leading-snug text-[#30203F]/90">
                    {reason.message}
                  </p>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
