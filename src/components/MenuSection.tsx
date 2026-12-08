import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MENU_HIGHLIGHTS, MenuItem } from '../data/cafeData';
import { PopText } from './PopText';

interface MenuSectionProps {
  onSelectDish: (dishName: string) => void;
}

const CATEGORIES: Array<'All' | MenuItem['category']> = [
  'All',
  'Mains & Pasta',
  'Pizzas',
  'Sides & Shares',
  'Sweets & Sips',
];

export const MenuSection: React.FC<MenuSectionProps> = ({ onSelectDish }) => {
  const [filter, setFilter] = useState<'All' | MenuItem['category']>('All');

  const items =
    filter === 'All'
      ? MENU_HIGHLIGHTS
      : MENU_HIGHLIGHTS.filter((item) => item.category === filter);

  return (
    <section id="menu" className="relative z-20 w-full self-pad bg-[#f5e3cd]">
      <div className="max-w-[88rem] mx-auto">
        {/* Header Row matching cravburgers.shop/menu */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
          <div className="space-y-3">
            <p className="text-[#f4a804] -rotate-5 uppercase text-stroke-180 text-2xl sm:text-4xl lg:text-[2.6vw] font-modak leading-[0.9] w-fit">
              ALL-DAY KITCHEN
            </p>
            <PopText
              as="h2"
              text="OUR FINEST CAFE PICKS"
              className="text-[#f91814] text-stroke-180 heading300 uppercase leading-[0.8]"
            />
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="font-sans-clean text-sm sm:text-base font-semibold text-[#1b1b1b]/80 tabular-nums">
              {items.length} featured highlights · Avg ₹200–₹1,000 per person
            </p>

            {/* Interactive category filter tabs */}
            <div
              role="tablist"
              aria-label="Menu category filter"
              className="flex flex-wrap gap-2 bg-white/75 p-1.5 rounded-2xl border border-[#1b1b1b]/10"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded-xl font-sans-clean text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                    filter === cat
                      ? 'bg-[#f91814] text-white'
                      : 'text-[#1b1b1b] hover:bg-[#f5e3cd]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Column Menu Grid with cravburgers.shop Checkerboard Ribbon */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10">
          {items.map((dish, idx) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              className="group relative rounded-[26px] bg-white overflow-hidden shadow-[0_14px_36px_rgba(27,27,27,0.08)] border border-[#1b1b1b]/10 flex flex-col justify-between"
            >
              {/* Signature red/white checkered ribbon behind image seam */}
              <div
                className="absolute inset-x-0 top-[54%] -translate-y-1/2 z-10 pointer-events-none checker-ribbon translate-x-full group-hover:translate-x-0"
                aria-hidden="true"
              >
                <div className="grid grid-cols-12 h-5">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className={i % 2 === 0 ? 'bg-[#f91814]' : 'bg-white'} />
                  ))}
                </div>
                <div className="grid grid-cols-12 h-5">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#f91814]'} />
                  ))}
                </div>
              </div>

              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#f5e3cd]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="relative z-20 bg-white p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 font-sans-clean text-xs font-semibold uppercase tracking-wider text-[#1b1b1b]/65">
                    <span>
                      {dish.category} · {dish.diet}
                    </span>
                    <span className="text-[#f91814]">{dish.tag}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 mt-2">
                    <h3 className="font-modak text-2xl sm:text-[1.7rem] text-[#1b1b1b] leading-tight">
                      {dish.name}
                    </h3>
                    <span className="font-sans-clean font-bold text-xl text-[#f91814] tabular-nums shrink-0">
                      {dish.price}
                    </span>
                  </div>
                  <p className="font-sans-clean text-sm text-[#1b1b1b]/80 mt-2.5 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDish(dish.name)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#f5e3cd] hover:bg-[#f91814] text-[#1b1b1b] hover:text-white font-sans-clean font-semibold text-sm transition-colors cursor-pointer min-h-[42px]"
                >
                  Order / Reserve for This Dish
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
