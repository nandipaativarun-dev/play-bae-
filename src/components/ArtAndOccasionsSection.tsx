import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { OCCASIONS_JOURNEY } from '../data/cafeData';
import { PaintBrushVector, WaveDivider } from './GameVectors';

export const ArtAndOccasionsSection: React.FC = () => {
  const journeyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start center', 'end center'],
  });

  const brushTop = useTransform(scrollYProgress, [0, 1], ['4%', '92%']);
  const brushRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-18, 18, -12]);

  return (
    <section
      id="art-studio"
      className="relative w-full bg-[#ffd750] overflow-x-clip"
    >
      {/* Top wavy cream transition into mustard section (exact cravburgers.shop #map-desktop) */}
      <WaveDivider fill="#f5e3cd" flip className="-mt-px" />

      <div
        ref={journeyRef}
        className="relative max-w-[88rem] mx-auto px-4 sm:px-8 lg:px-[2.5vw] pt-12 sm:pt-16 pb-20 sm:pb-28"
      >
        {/* Header block */}
        <div className="relative z-10 max-w-4xl space-y-4">
          <p className="text-[#f4a804] -rotate-6 text-stroke-180 text-2xl sm:text-4xl lg:text-[2.8vw] font-modak leading-[0.9] uppercase w-fit">
            CERAMIC &amp; ART STUDIO
          </p>
          <h2 className="text-white text-stroke-180-mustard heading300 uppercase leading-[0.84]">
            PAINT. CREATE. TAKE IT HOME.
          </h2>
          <p className="text40 max-w-xl text-[#1b1b1b] font-mouse-memoirs leading-snug pt-2">
            Pick a raw ceramic piece from our studio shelf, choose your colors, take your time with friends or a date, and carry home what you made.
          </p>
          <p className="font-sans-clean text-sm sm:text-base font-semibold text-[#4c0016]">
            Perfect for Dates · Birthdays · Friends · Family · Corporate Teams
          </p>
        </div>

        {/* Desktop & Tablet Winding Journey (adapting cravburgers.shop SVG path + tilted stops) */}
        <div className="relative mt-16 lg:mt-20">
          {/* Central dashed winding SVG spine */}
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-40 pointer-events-none z-0"
            aria-hidden="true"
          >
            <svg viewBox="0 0 160 1200" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M80,0 C150,180 10,320 80,500 C150,680 10,840 80,1040 C120,1130 80,1180 80,1200"
                fill="none"
                stroke="#f91814"
                strokeWidth="6"
                strokeDasharray="16 14"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          </div>

          {/* Traveling Paintbrush on Scroll */}
          <motion.div
            style={{ top: brushTop, rotate: brushRotate }}
            className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-30 pointer-events-none items-center justify-center"
            aria-hidden="true"
          >
            <div className="bg-white rounded-full p-2.5 shadow-xl border-4 border-[#1b1b1b]">
              <PaintBrushVector className="w-12 h-12" />
            </div>
          </motion.div>

          {/* 5 Occasion & Art Studio Stops */}
          <div className="relative z-10 space-y-12 md:space-y-20">
            {OCCASIONS_JOURNEY.map((stop, idx) => {
              const isRight = stop.side === 'right';
              return (
                <motion.div
                  key={stop.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.05, duration: 0.45 }}
                  className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 ${
                    isRight ? 'md:justify-end' : 'md:justify-start'
                  }`}
                >
                  <div
                    className={`w-full md:w-[42%] flex flex-col ${
                      isRight ? 'md:items-end md:text-right' : 'md:items-start md:text-left'
                    } items-center text-center`}
                  >
                    <p
                      className={`text-[#f91814] uppercase text-stroke-small text-2xl sm:text-3xl font-modak leading-none mb-3 ${stop.rotation}`}
                    >
                      {stop.kicker}
                    </p>

                    <div className="group w-full max-w-sm rounded-[24px] overflow-hidden bg-white p-3 shadow-[0_18px_40px_rgba(27,27,27,0.16)] border-2 border-[#1b1b1b]/15 transition-transform duration-300 hover:-translate-y-1.5">
                      <div className="aspect-[4/3] w-full rounded-[16px] overflow-hidden bg-[#f5e3cd]">
                        <img
                          src={stop.image}
                          alt={`${stop.title} at Play Bae Cafe`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="pt-3 px-2 pb-1 text-left">
                        <h3 className="font-modak text-2xl text-[#1b1b1b]">{stop.title}</h3>
                        <p className="font-sans-clean text-sm text-[#1b1b1b]/80 mt-1 leading-relaxed">
                          {stop.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom wavy transition back to #f5e3cd beige */}
      <WaveDivider fill="#f5e3cd" className="-mb-px" />
    </section>
  );
};
