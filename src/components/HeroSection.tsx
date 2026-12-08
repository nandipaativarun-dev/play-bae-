import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { CAFE_ASSETS } from '../data/assets';
import { BlobButton } from './BlobButton';
import { PopText } from './PopText';
import { DiceVector, MeepleVector, PaintBrushVector } from './GameVectors';

interface HeroSectionProps {
  ready: boolean;
  onOpenBooking: (mode: 'reserve' | 'order') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onOpenBooking }) => {
  const containerRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 20 });

  const imgX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const imgY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const propX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const propY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex flex-col justify-between items-center pt-24 sm:pt-28 lg:pt-[7vw] pb-8 lg:pb-[2.5vw] px-4 sm:px-8 lg:px-[2.5vw] overflow-hidden bg-[#f5e3cd]"
    >
      {/* Top Giant Wordmark + Tilted Kickers (cravburgers.shop signature hero lockup) */}
      <div className="relative w-full max-w-[92rem] flex flex-col items-center">
        <div className="relative w-fit mx-auto">
          <PopText
            as="h1"
            text="PLAY BAE"
            delay={ready ? 0.05 : 0}
            className="text-[22vw] sm:text-[21vw] lg:text-[19vw] leading-[0.8] text-center text-[#f91814] text-stroke-180 font-mouse-memoirs uppercase tracking-tight"
          />

          {/* Top-left rotated kicker */}
          <motion.p
            initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 14 } : {}}
            transition={{ delay: 0.25, type: 'spring', stiffness: 220, damping: 16 }}
            className="hidden sm:block absolute top-[8%] -left-[6%] text-[#f4a804] z-10 text-stroke-180 text-center text-2xl lg:text-[2.6vw] font-modak leading-[0.9]"
          >
            BOARD · ART
          </motion.p>

          {/* Bottom-right rotated kicker */}
          <motion.p
            initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: -12 } : {}}
            transition={{ delay: 0.35, type: 'spring', stiffness: 220, damping: 16 }}
            className="hidden sm:block absolute bottom-[8%] -right-[6%] text-[#f4a804] z-10 text-stroke-180 text-center text-2xl lg:text-[2.6vw] font-modak leading-[0.9]"
          >
            EAT · PLAY
          </motion.p>
        </div>

        {/* Mobile tagline fallback */}
        <p className="sm:hidden font-modak text-[#f4a804] text-stroke-small text-2xl mt-2 tracking-wide">
          BOARD • ART • EAT
        </p>

        {/* Centerpiece Tabletop Cutout + Overlapping Mustard CAFE Wordmark */}
        <div className="relative flex flex-col items-center justify-center -mt-4 sm:-mt-[3vw] lg:-mt-[5vw] z-20">
          {/* Floating playful SVG props */}
          <motion.div
            style={{ x: propX, y: propY }}
            className="hidden md:block absolute -left-24 top-10 z-30 pointer-events-none animate-float-slow"
          >
            <DiceVector color="#f91814" className="w-16 h-16 lg:w-20 lg:h-20 -rotate-12" />
          </motion.div>
          <motion.div
            style={{ x: propX, y: propY }}
            className="hidden md:block absolute -right-24 top-16 z-30 pointer-events-none animate-float-slow"
          >
            <PaintBrushVector className="w-16 h-16 lg:w-20 lg:h-20 rotate-12" />
          </motion.div>
          <motion.div
            style={{ x: imgX, y: imgY }}
            className="hidden lg:block absolute -left-12 bottom-16 z-30 pointer-events-none"
          >
            <MeepleVector color="#60a905" className="w-16 h-16 rotate-[-15deg]" />
          </motion.div>

          {/* Main Circular Tabletop Feast Cutout */}
          <motion.div
            style={{ x: imgX, y: imgY }}
            initial={{ opacity: 0, scale: 0.72, y: 36 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ delay: 0.15, type: 'spring', stiffness: 170, damping: 18 }}
            className="w-[74vw] h-[74vw] sm:w-[46vw] sm:h-[46vw] lg:w-[32vw] lg:h-[32vw] max-w-[520px] max-h-[520px] rounded-full overflow-hidden border-[6px] sm:border-[10px] border-white shadow-[0_24px_60px_rgba(27,27,27,0.18)] bg-[#f5e3cd]"
          >
            <img
              src={CAFE_ASSETS.heroTabletopFeast}
              alt="Play Bae Cafe artisan black olive pizza surrounded by board game dice, meeples, playing cards, and a paintbrush"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Overlapping Giant Mustard Wordmark */}
          <motion.p
            initial={{ opacity: 0, scale: 0.85, y: 24 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ delay: 0.35, type: 'spring', stiffness: 200, damping: 18 }}
            className="text-center text-[17vw] sm:text-[13vw] lg:text-[10.5vw] font-modak uppercase relative z-30 text-stroke-180 text-[#f4a804] -mt-10 sm:-mt-14 lg:-mt-[5vw] leading-[0.85] pointer-events-none"
          >
            CAFE
          </motion.p>

          {/* Primary CTAs right below centerpiece */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.45, duration: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-3 sm:mt-4 z-30"
          >
            <BlobButton
              label="Reserve a Table"
              variant="red"
              onClick={() => onOpenBooking('reserve')}
            />
            <BlobButton
              label="Order Online"
              variant="black"
              onClick={() => onOpenBooking('order')}
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom Corner Editorial Blurbs (cravburgers.shop signature hero corners) */}
      <div className="w-full max-w-[92rem] flex flex-col lg:flex-row justify-between items-center lg:items-end gap-4 mt-8 lg:-mt-20 relative z-20 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="w-full sm:w-96 lg:w-[23vw] pointer-events-auto"
        >
          <p className="text40 leading-tight text-center lg:text-left text-[#1b1b1b]">
            250+ curated board games and patient rule-explainers ready to turn any table into an unforgettable night.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="w-full sm:w-96 lg:w-[23vw] pointer-events-auto"
        >
          <p className="text40 leading-tight text-center lg:text-right text-[#1b1b1b]">
            Hands-on ceramic painting, handcrafted pizzas, and coastal vibes in Besant Nagar &amp; Thoraipakkam.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
