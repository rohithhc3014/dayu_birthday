import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Heart, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthday';
import { PhotoFrame } from './PhotoFrame';

export const MemoryTimeline: React.FC = () => {
  const { heading, subtitle, memories } = birthdayConfig.timeline;

  return (
    <section id="timeline" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8C88F]/40 bg-[#FFF9F5]/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-[#E8C88F]">
          <Sparkles className="h-3.5 w-3.5 text-[#F8C8DC]" />
          <span>Timeline of Us</span>
        </div>
        <h2 className="font-display text-3xl font-bold text-[#FFF9F5] text-glow sm:text-5xl">
          {heading}
        </h2>
        <p className="font-romantic mt-3 text-lg italic text-[#F8C8DC] sm:text-xl">
          {subtitle}
        </p>
      </motion.div>

      <div className="relative">
        {/* Vertical glowing line */}
        <div
          aria-hidden="true"
          className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F8C8DC]/20 via-[#E8C88F]/75 to-[#DCC6F5]/20 md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-12">
          {memories.map((memory, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className={`relative flex flex-col pl-14 md:flex-row md:items-center md:pl-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Heart Node on timeline */}
                <div className="absolute left-5 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#E8C88F] bg-[#30203F] shadow-[0_0_18px_rgba(248,200,220,0.6)] md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                  <Heart className="h-3.5 w-3.5 fill-[#F8C8DC] text-[#F8C8DC]" />
                </div>

                {/* Card Column */}
                <div className={`w-full md:w-[46%] ${isLeft ? 'md:pr-6' : 'md:pl-6'}`}>
                  <div className="glass-card group overflow-hidden rounded-3xl p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5">
                    <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-2xl">
                      <PhotoFrame
                        src={memory.photo}
                        alt={memory.title}
                        label={memory.category}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full border border-[#E8C88F]/50 bg-[#30203F]/80 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-[#E8C88F] backdrop-blur-md">
                        {memory.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#F8C8DC]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{memory.date}</span>
                    </div>

                    <h3 className="font-display mt-1.5 text-xl font-semibold text-[#FFF9F5] sm:text-2xl">
                      {memory.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#FFF9F5]/80">
                      {memory.description}
                    </p>
                  </div>
                </div>

                {/* Empty spacer for alternating layout */}
                <div className="hidden md:block md:w-[46%]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
