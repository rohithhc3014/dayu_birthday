import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import { birthdayConfig } from './config/birthday';
import { RomanticEffects } from './components/RomanticEffects';
import { OpeningScreen } from './components/OpeningScreen';
import { BirthdayHero } from './components/BirthdayHero';
import { PhotoGallery } from './components/PhotoGallery';
import { LoveLetter } from './components/LoveLetter';
import { MemoryTimeline } from './components/MemoryTimeline';
import { MusicPlayer } from './components/MusicPlayer';
import { BirthdayCake } from './components/BirthdayCake';
import { SurpriseGift } from './components/SurpriseGift';
import { ReasonsCards } from './components/ReasonsCards';
import { FinalCelebration } from './components/FinalCelebration';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: '30 Photos', href: '#gallery' },
  { label: 'Letter', href: '#love-letter' },
  { label: 'Our Story', href: '#timeline' },
  { label: 'Song', href: '#music' },
  { label: 'Cake', href: '#cake' },
  { label: 'Gift', href: '#secret-gift' },
  { label: '10 Reasons', href: '#reasons' },
];

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setHasEntered(false);
    }, 350);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden romantic-bg-gradient text-[#FFF9F5]">
      <RomanticEffects />

      <AnimatePresence mode="wait">
        {!hasEntered && <OpeningScreen onOpen={() => setHasEntered(true)} />}
      </AnimatePresence>

      {hasEntered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          {/* Glassmorphic Navigation Bar */}
          <header className="fixed inset-x-0 top-0 z-40 border-b border-[#E8C88F]/20 bg-[#241631]/75 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
              <a
                href="#hero"
                className="inline-flex items-center gap-2 font-display text-base font-bold tracking-wide text-[#FFF9F5] sm:text-lg"
              >
                <Heart className="h-4 w-4 fill-[#EFA8C8] text-[#EFA8C8]" />
                <span>{birthdayConfig.websiteTitle}</span>
              </a>

              {/* Desktop Navigation */}
              <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-xs font-medium tracking-wider uppercase text-[#FFF9F5]/80 transition hover:text-[#E8C88F]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF9F5]/20 bg-[#FFF9F5]/10 text-[#FFF9F5] lg:hidden cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>

            {/* Mobile Dropdown Menu */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.nav
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden border-t border-[#E8C88F]/15 bg-[#241631]/95 px-4 py-3 lg:hidden"
                >
                  <div className="grid grid-cols-2 gap-2">
                    {NAV_LINKS.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-xl border border-[#FFF9F5]/10 bg-[#FFF9F5]/5 px-3 py-2 text-center text-xs font-medium tracking-wider uppercase text-[#FFF9F5] transition hover:bg-[#EFA8C8]/25"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>
          </header>

          <main>
            <BirthdayHero />
            <PhotoGallery />
            <LoveLetter />
            <MemoryTimeline />
            <MusicPlayer />
            <BirthdayCake />
            <SurpriseGift />
            <ReasonsCards />
            <FinalCelebration onReplay={handleReplay} />
          </main>
        </motion.div>
      )}
    </div>
  );
}

export default App;
