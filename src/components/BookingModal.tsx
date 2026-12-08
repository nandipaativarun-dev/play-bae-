import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, MessageCircle } from 'lucide-react';
import { LINKS, LOCATIONS } from '../data/cafeData';

interface BookingModalProps {
  open: boolean;
  mode: 'reserve' | 'order';
  selectedDish: string | null;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  mode,
  selectedDish,
  onClose,
}) => {
  const [branchId, setBranchId] = useState<'besant-nagar' | 'thoraipakkam'>('besant-nagar');
  const [groupSize, setGroupSize] = useState('4');

  const branch = LOCATIONS.find((l) => l.id === branchId) ?? LOCATIONS[0];

  const whatsappText = encodeURIComponent(
    mode === 'order'
      ? `Hi Play Bae Cafe (${branch.name})! I'd like to order${
          selectedDish ? ` ${selectedDish}` : ' from your all-day menu'
        }.`
      : `Hi Play Bae Cafe (${branch.name})! I'd like to reserve a table for ${groupSize} people.`
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[10000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ scale: 0.92, y: 18, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 12, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-[28px] bg-[#f5e3cd] border-4 border-white p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#1b1b1b] text-white flex items-center justify-center hover:bg-[#f91814] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="font-modak text-xl text-[#f4a804] uppercase">
              Play Bae Cafe · Chennai
            </p>
            <h3
              id="booking-modal-title"
              className="font-modak text-4xl text-[#f91814] mt-1 leading-none"
            >
              {mode === 'reserve' ? 'Reserve a Table' : 'Order Online'}
            </h3>

            {selectedDish && (
              <p className="font-sans-clean text-sm font-semibold text-[#4c0016] mt-2">
                Selected highlight: {selectedDish}
              </p>
            )}

            <div className="mt-5 space-y-4 font-sans-clean">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#1b1b1b]/70 mb-2">
                  Choose Branch
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {LOCATIONS.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setBranchId(loc.id)}
                      className={`p-3 rounded-xl border-2 text-left transition-colors cursor-pointer ${
                        branchId === loc.id
                          ? 'bg-[#1b1b1b] text-[#f5e3cd] border-[#1b1b1b]'
                          : 'bg-white text-[#1b1b1b] border-[#1b1b1b]/15 hover:border-[#1b1b1b]'
                      }`}
                    >
                      <span className="block font-bold text-sm">{loc.name}</span>
                      <span className="block text-xs opacity-75 mt-0.5">11 AM – 11 PM</span>
                    </button>
                  ))}
                </div>
              </div>

              {mode === 'reserve' && (
                <div>
                  <label
                    htmlFor="group-size-select"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1b1b1b]/70 mb-1.5"
                  >
                    Group Size
                  </label>
                  <select
                    id="group-size-select"
                    value={groupSize}
                    onChange={(e) => setGroupSize(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1b1b1b]/20 text-sm font-semibold text-[#1b1b1b]"
                  >
                    <option value="2">2 Guests (Date / Duo Table)</option>
                    <option value="4">4 Guests (Standard Booth)</option>
                    <option value="6">6 Guests (Group Game Table)</option>
                    <option value="10+">10+ Guests (Birthday / Team Outing)</option>
                  </select>
                </div>
              )}

              <div className="pt-2 space-y-2.5">
                <a
                  href={`${LINKS.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#1b1b1b] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {mode === 'reserve'
                      ? 'Confirm Instantly on WhatsApp'
                      : 'Order / Inquire via WhatsApp'}
                  </span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={LINKS.zomato}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-xl bg-[#f91814] hover:bg-[#1b1b1b] text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Zomato</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={LINKS.swiggyDineout}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-xl bg-[#ffd750] hover:bg-[#f4a804] text-[#1b1b1b] font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Swiggy Dineout</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
