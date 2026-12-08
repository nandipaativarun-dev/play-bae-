import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { LINKS } from '../data/cafeData';
import { RollingText } from './RollingText';
import { PopText } from './PopText';
import {
  CardVector,
  DiceVector,
  MeepleVector,
  PaintBrushVector,
  PizzaSliceVector,
} from './GameVectors';

const MARQUEE_PHRASES = [
  'BOARD GAMES',
  'ART',
  'EAT',
  'REPEAT',
  'BESANT NAGAR',
  'THORAIPAKKAM',
];

const FOOTER_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Games', href: '#games' },
  { label: 'Art Studio', href: '#art-studio' },
  { label: 'Menu', href: '#menu' },
  { label: 'Locations', href: '#locations' },
];

export const MarqueeAndFooter: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  // Juggling upward burst of vector props behind giant footer wordmark
  const prop1Y = useTransform(scrollYProgress, [0.2, 1], [60, -34]);
  const prop2Y = useTransform(scrollYProgress, [0.25, 1], [80, -48]);
  const prop3Y = useTransform(scrollYProgress, [0.3, 1], [70, -38]);
  const prop4Y = useTransform(scrollYProgress, [0.35, 1], [90, -52]);
  const propRotate = useTransform(scrollYProgress, [0, 1], [-18, 16]);

  return (
    <>
      {/* Kinetic Marquee Ticker */}
      <div className="w-full overflow-hidden bg-[#f91814] border-y-4 border-[#1b1b1b] py-4 select-none">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map(
            (phrase, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-8 font-modak text-3xl sm:text-5xl text-[#ffd750] tracking-wide whitespace-nowrap"
              >
                <span>{phrase}</span>
                <span className="text-white text-2xl" aria-hidden="true">
                  •
                </span>
              </span>
            )
          )}
        </div>
      </div>

      {/* Signature cravburgers.shop Animated Footer */}
      <footer
        ref={footerRef}
        className="relative w-full overflow-hidden self-pad pb-8 sm:pb-12 bg-[#f5e3cd]"
      >
        <div className="max-w-[88rem] mx-auto relative z-30">
          {/* Top link strip + Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-5">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text40 uppercase font-mouse-memoirs hover:text-[#f91814] transition-colors whitespace-nowrap shrink-0"
                >
                  <RollingText text={link.label} />
                </a>
              ))}
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text40 uppercase font-mouse-memoirs hover:text-[#f91814] transition-colors whitespace-nowrap shrink-0"
              >
                <RollingText text="Instagram" />
              </a>
            </nav>

            <p className="text40 uppercase opacity-80 font-mouse-memoirs text-center">
              © 2026 Play Bae Cafe — All rights reserved
            </p>
          </div>

          {/* Hairline rule */}
          <div className="h-[2px] w-full bg-[#1b1b1b]/20" />

          {/* Secondary metadata row */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 opacity-85">
            <p className="text40 uppercase font-mouse-memoirs text-center sm:text-left">
              Board • Art • Eat · 250+ Games · Besant Nagar &amp; Thoraipakkam
            </p>
            <p className="text40 uppercase font-mouse-memoirs tabular-nums text-center sm:text-right">
              Open Daily 11 AM – 11 PM · +91 78258 99949
            </p>
          </div>

          {/* Giant Stroked Wordmark with Scroll-Triggered Juggling Props */}
          <div className="relative mt-12 sm:mt-20 pt-8 min-h-[120px] sm:min-h-[200px]">
            <div
              className="pointer-events-none absolute inset-x-0 -top-4 sm:-top-8 z-20 flex justify-around items-end px-4"
              aria-hidden="true"
            >
              <motion.div style={{ y: prop1Y, rotate: propRotate }}>
                <DiceVector color="#f91814" className="w-12 h-12 sm:w-20 sm:h-20 lg:w-28 lg:h-28" />
              </motion.div>
              <motion.div style={{ y: prop2Y, rotate: propRotate }}>
                <MeepleVector color="#ffd750" className="w-12 h-12 sm:w-20 sm:h-20 lg:w-28 lg:h-28" />
              </motion.div>
              <motion.div style={{ y: prop3Y, rotate: propRotate }} className="hidden sm:block">
                <CardVector className="w-14 h-14 sm:w-20 sm:h-20 lg:w-28 lg:h-28" />
              </motion.div>
              <motion.div style={{ y: prop4Y, rotate: propRotate }}>
                <PaintBrushVector className="w-12 h-12 sm:w-20 sm:h-20 lg:w-28 lg:h-28" />
              </motion.div>
              <motion.div style={{ y: prop2Y, rotate: propRotate }} className="hidden md:block">
                <PizzaSliceVector className="w-16 h-16 lg:w-28 lg:h-28" />
              </motion.div>
            </div>

            <PopText
              as="h2"
              text="PLAY BAE"
              className="heading600 text-center text-[#f91814] text-stroke z-10 relative select-none"
            />
          </div>
        </div>
      </footer>
    </>
  );
};
