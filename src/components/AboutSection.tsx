import React from 'react';
import { motion } from 'motion/react';
import { CAFE_ASSETS } from '../data/assets';
import { BlobButton } from './BlobButton';
import { PeelSticker } from './PeelSticker';
import { PopText } from './PopText';

const POLAROIDS = [
  {
    src: CAFE_ASSETS.realCafeInterior,
    alt: 'Warm wood tables, tan leather booths, and vibrant wall art inside Play Bae Cafe',
    caption: 'Tan Booths & Art Walls',
    rotateClass: 'md:rotate-[5deg] -rotate-6 translate-y-2 md:translate-y-0',
  },
  {
    src: CAFE_ASSETS.realFriendsPizzaGame,
    alt: 'Friends gathered around a wooden board playing card games with fresh pizza and mocktails',
    caption: 'Zero Screens · Real Laughs',
    rotateClass: 'md:rotate-[-2deg] rotate-2 z-10',
  },
  {
    src: CAFE_ASSETS.realCeramicPainting,
    alt: 'Guest hand-painting a ceramic snowflake piece with bright acrylic colors',
    caption: 'Paint & Take It Home',
    rotateClass: 'md:rotate-[-6deg] rotate-6 translate-y-2 md:translate-y-0',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative z-20 w-full overflow-x-clip self-pad text-center bg-[#f5e3cd]"
    >
      <div className="max-w-[88rem] mx-auto space-y-6 sm:space-y-8">
        <div className="relative space-y-3">
          <p className="text-[#f91814] -rotate-3 mx-auto text-stroke-180 text-2xl sm:text-4xl lg:text-[2.6vw] font-modak leading-[0.9] uppercase">
            PUT PHONES DOWN
          </p>

          <PopText
            as="h2"
            text="PLAY MORE. SCROLL LESS."
            className="text-stroke-180 w-full max-w-[68rem] mx-auto text-center text-[#f91814] heading300 uppercase leading-[0.8]"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="text-[#1b1b1b] text40 max-w-2xl mx-auto pt-2 leading-snug"
          >
            Play Bae Cafe is Chennai’s cozy playground for unhurried hangouts—250+ tabletop games, hands-on ceramic painting, and an all-day kitchen made to share across warm wooden booths.
          </motion.p>
        </div>

        <div className="pt-2 pb-6">
          <BlobButton label="Explore 250+ Games" href="#games" variant="red" />
        </div>

        {/* Tilted Polaroid 3-Card Trio + Peelable Mascot Sticker (cravburgers.shop signature) */}
        <div className="relative pt-6 sm:pt-10 pb-4 max-w-5xl mx-auto">
          <div className="hidden sm:block absolute -top-12 -left-4 lg:-left-10 w-36 lg:w-48 z-30">
            <PeelSticker
              src={CAFE_ASSETS.stickerMascot}
              alt="Play Bae Cafe ceramic mug mascot holding dice and paintbrush"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-5 items-center">
            {POLAROIDS.map((card, idx) => (
              <motion.div
                key={card.caption}
                initial={{ opacity: 0, y: 30, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.1, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
                className={`group rounded-[22px] overflow-hidden bg-white p-2.5 sm:p-3 shadow-[0_16px_38px_rgba(27,27,27,0.12)] border-2 border-[#1b1b1b]/10 transition-shadow ${card.rotateClass}`}
              >
                <div className="aspect-[4/4.6] w-full rounded-[16px] overflow-hidden bg-[#f5e3cd]">
                  <img
                    src={card.src}
                    alt={card.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="font-modak text-lg sm:text-xl text-[#f91814] pt-2.5 pb-1 tracking-wide">
                  {card.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
