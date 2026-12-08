import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GAME_CATEGORIES, GameCategory } from '../data/cafeData';
import { PopText } from './PopText';
import {
  CardVector,
  DiceVector,
  MeepleVector,
  PaintBrushVector,
} from './GameVectors';

export const BoardGamesSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<GameCategory>(GAME_CATEGORIES[0]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const yDiceLeft = useTransform(scrollYProgress, [0, 1], [60, -80]);
  const yCardsRight = useTransform(scrollYProgress, [0, 1], [-50, 75]);
  const yMeepleLeft = useTransform(scrollYProgress, [0, 1], [80, -65]);
  const yDiceRight = useTransform(scrollYProgress, [0, 1], [40, -90]);

  return (
    <section
      id="games"
      className="relative w-full overflow-x-clip px-4 sm:px-8 lg:px-[2.5vw] py-16 lg:py-[5vw] bg-[#f5e3cd]"
    >
      {/* Part A: cravburgers.shop #ingredients parallax headline stage */}
      <div
        ref={stageRef}
        className="relative max-w-[88rem] mx-auto py-8 sm:py-16 flex flex-col items-center justify-center"
      >
        <p className="text-[#f91814] -rotate-6 mx-auto uppercase text-stroke-180 text-center text-2xl sm:text-4xl lg:text-[2.8vw] font-modak leading-[0.9] mb-4">
          250+ BOARD GAMES
        </p>

        <div className="relative w-full flex flex-col items-center gap-1 sm:gap-2">
          <PopText
            as="h2"
            text="EVERY TABLE"
            className="heading300 text-center uppercase text-stroke-180 text-[#f91814] leading-[0.78]"
          />
          <PopText
            as="p"
            text="PACKED WITH"
            delay={0.08}
            className="heading300 text-center uppercase text-stroke-180 text-[#f91814] leading-[0.78]"
          />
          <PopText
            as="p"
            text="PURE PLAYTIME"
            delay={0.16}
            className="heading300 text-center uppercase text-stroke-180 text-[#f91814] leading-[0.78]"
          />

          {/* Floating scroll-parallax game tokens */}
          <motion.div
            style={{ y: yDiceLeft }}
            className="hidden sm:block absolute left-[6%] lg:left-[12%] top-[4%] z-20 pointer-events-none"
          >
            <DiceVector color="#f91814" className="w-20 h-20 lg:w-32 lg:h-32 -rotate-12 drop-shadow-lg" />
          </motion.div>

          <motion.div
            style={{ y: yCardsRight }}
            className="hidden sm:block absolute right-[6%] lg:right-[11%] top-[16%] z-20 pointer-events-none"
          >
            <CardVector className="w-24 h-24 lg:w-36 lg:h-36 rotate-12 drop-shadow-lg" />
          </motion.div>

          <motion.div
            style={{ y: yMeepleLeft }}
            className="hidden sm:block absolute left-[8%] lg:left-[14%] bottom-[2%] z-20 pointer-events-none"
          >
            <MeepleVector color="#ffd750" className="w-20 h-20 lg:w-32 lg:h-32 rotate-[10deg] drop-shadow-lg" />
          </motion.div>

          <motion.div
            style={{ y: yDiceRight }}
            className="hidden sm:block absolute right-[8%] lg:right-[15%] -bottom-[4%] z-20 pointer-events-none"
          >
            <PaintBrushVector className="w-20 h-20 lg:w-28 lg:h-28 -rotate-12 drop-shadow-lg" />
          </motion.div>
        </div>

        <p className="text40 text-center text-[#1b1b1b] max-w-2xl mx-auto mt-8 leading-snug">
          Not sure where to start? Our game hosts ask your group’s mood and experience level, pick the right box off the shelf, and explain every rule patiently.
        </p>

        {/* Quiet unboxed pricing metadata line */}
        <p className="font-sans-clean text-sm sm:text-base font-semibold text-[#4c0016] mt-3 tabular-nums">
          Game library access from ₹100 / head · Rule walkthroughs always included
        </p>
      </div>

      {/* Part B: 5 Interactive Board Game Categories with cravburgers.shop checkered ribbon */}
      <div className="max-w-[88rem] mx-auto mt-8 sm:mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {GAME_CATEGORIES.map((cat) => {
            const isSelected = activeCategory.id === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`group text-left relative rounded-[24px] bg-white overflow-hidden transition-transform duration-300 hover:-translate-y-2 cursor-pointer flex flex-col justify-between min-h-[320px] shadow-[0_12px_30px_rgba(27,27,27,0.08)] border-2 ${
                  isSelected ? 'border-[#f91814] ring-4 ring-[#ffd750]/60' : 'border-[#1b1b1b]/10'
                }`}
              >
                {/* Checkered diner ribbon behind photo on hover (cravburgers.shop signature) */}
                <div
                  className="absolute inset-x-0 top-[44%] -translate-y-1/2 z-10 pointer-events-none checker-ribbon translate-x-full group-hover:translate-x-0"
                  aria-hidden="true"
                >
                  <div className="grid grid-cols-12 h-4">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <span
                        key={i}
                        className={i % 2 === 0 ? 'bg-[#f91814]' : 'bg-white'}
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-12 h-4">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <span
                        key={i}
                        className={i % 2 === 0 ? 'bg-white' : 'bg-[#f91814]'}
                      />
                    ))}
                  </div>
                </div>

                <div className="relative h-44 w-full overflow-hidden bg-[#f5e3cd]">
                  <img
                    src={cat.image}
                    alt={`${cat.title} board games at Play Bae Cafe`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative z-20 bg-white p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="font-sans-clean text-xs font-semibold uppercase tracking-wider text-[#1b1b1b]/65 tabular-nums">
                      {cat.count} · {cat.vibe}
                    </div>
                    <h3 className="font-modak text-3xl text-[#f91814] mt-1 leading-none">
                      {cat.title}
                    </h3>
                    <p className="font-sans-clean text-sm text-[#1b1b1b]/80 mt-2 leading-relaxed line-clamp-3">
                      {cat.description}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-[#1b1b1b]/10 font-sans-clean text-xs font-semibold text-[#1b1b1b] flex items-center justify-between">
                    <span>{isSelected ? 'Selected Shelf' : 'View Shelf Picks'}</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Category Shelf Spotlight */}
        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 rounded-[24px] bg-[#1b1b1b] text-[#f5e3cd] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-modak text-2xl sm:text-3xl text-[#ffd750]">
              {activeCategory.title} Shelf — Staff Picks
            </p>
            <p className="font-sans-clean text-sm sm:text-base text-[#f5e3cd]/90">
              {activeCategory.description}
            </p>
          </div>
          <div className="font-sans-clean text-sm sm:text-base text-white/95 font-medium">
            <span className="text-[#ffd750] block text-xs uppercase tracking-wider mb-1">
              Guest Favorites on This Shelf
            </span>
            <span>{activeCategory.sampleTitles.join(' · ')}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
