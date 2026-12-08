import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RollingText } from './RollingText';

interface NavbarProps {
  onOpenBooking: (mode?: 'reserve' | 'order') => void;
}

const NAV_LINKS = [
  { label: 'Games', href: '#games' },
  { label: 'Art Studio', href: '#art-studio' },
  { label: 'Menu', href: '#menu' },
  { label: 'Locations', href: '#locations' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-[998] bg-[#f91814]/25 backdrop-blur-md"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 left-0 w-full z-[999] transition-colors duration-300 ${
          scrolled
            ? 'bg-[#f5e3cd]/92 backdrop-blur-md border-b border-[#1b1b1b]/10'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full flex items-center justify-between gap-8 px-4 sm:px-8 py-3 sm:py-4">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            className="font-modak text-[#f91814] text-stroke-small text-3xl sm:text-4xl lg:text-[2.8vw] leading-none hover:scale-105 transition-transform duration-200 whitespace-nowrap shrink-0"
          >
            PLAY BAE
          </a>

          {/* Zone 2: Clean single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-xl uppercase tracking-wide text-[#1b1b1b]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#f91814] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                <RollingText text={item.label} />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action on desktop + mobile dropdown drawer trigger */}
          <div className="flex items-center gap-3 shrink-0 relative">
            <button
              type="button"
              onClick={() => onOpenBooking('reserve')}
              className="font-mouse-memoirs text-lg sm:text-xl uppercase tracking-wide text-[#f5e3cd] bg-[#f91814] hover:bg-[#1b1b1b] px-5 sm:px-6 py-2 rounded-full transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <RollingText text="Reserve Table" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="playbae-drawer-menu"
              className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-full border-2 border-[#1b1b1b]/25 hover:border-[#1b1b1b] bg-[#f5e3cd]/90 text-[#1b1b1b] uppercase text-lg tracking-wide transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              <span className="flex flex-col gap-1 w-4" aria-hidden="true">
                <span
                  className={`block h-0.5 w-full bg-[#1b1b1b] rounded-full transition-transform duration-200 ${
                    menuOpen ? 'rotate-45 translate-y-1.5' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-full bg-[#1b1b1b] rounded-full transition-transform duration-200 ${
                    menuOpen ? '-rotate-45' : ''
                  }`}
                />
              </span>
            </button>

            {/* Signature cravburgers.shop red rounded dropdown drawer */}
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  id="playbae-drawer-menu"
                  role="menu"
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-[calc(100%+0.75rem)] right-0 w-[86vw] sm:w-80 bg-[#f91814] rounded-2xl p-6 shadow-2xl border-4 border-white z-[1000]"
                >
                  <div className="flex flex-col gap-3">
                    <a
                      role="menuitem"
                      href="#about"
                      onClick={() => setMenuOpen(false)}
                      className="font-modak text-3xl text-[#f5e3cd] hover:text-[#ffd750] uppercase transition-colors"
                    >
                      Concept
                    </a>
                    {NAV_LINKS.map((item) => (
                      <a
                        key={item.href}
                        role="menuitem"
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="font-modak text-3xl text-[#f5e3cd] hover:text-[#ffd750] uppercase transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                    <a
                      role="menuitem"
                      href="#reviews"
                      onClick={() => setMenuOpen(false)}
                      className="font-modak text-3xl text-[#f5e3cd] hover:text-[#ffd750] uppercase transition-colors"
                    >
                      Reviews
                    </a>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#f5e3cd]/25">
                    <p className="font-mouse-memoirs text-sm text-[#f5e3cd]/90 uppercase tracking-[0.2em]">
                      Board · Art · Eat — Besant Nagar &amp; Thoraipakkam
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>
    </>
  );
};
