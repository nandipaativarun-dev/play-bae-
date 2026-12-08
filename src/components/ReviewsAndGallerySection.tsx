import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink } from 'lucide-react';
import { GALLERY_PHOTOS, LINKS, REVIEWS } from '../data/cafeData';
import { PopText } from './PopText';

export const ReviewsAndGallerySection: React.FC = () => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <>
      {/* Reviews Section */}
      <section id="reviews" className="relative z-20 w-full self-pad bg-[#f5e3cd]">
        <div className="max-w-[88rem] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-2">
              <p className="text-[#f4a804] -rotate-4 uppercase text-stroke-180 text-2xl sm:text-4xl lg:text-[2.6vw] font-modak leading-[0.9] w-fit">
                LOVED BY CHENNAI
              </p>
              <PopText
                as="h2"
                text="4.6★ ON GOOGLE"
                className="text-[#f91814] text-stroke-180 heading300 uppercase leading-[0.8]"
              />
            </div>

            <div className="rounded-2xl bg-white px-6 py-4 border-2 border-[#1b1b1b]/10 shadow-sm">
              <p className="font-modak text-3xl text-[#f91814] tabular-nums leading-none">
                4.6 ★ · 360+ Reviews
              </p>
              <p className="font-sans-clean text-xs sm:text-sm text-[#1b1b1b]/75 mt-1">
                Verified Google &amp; Dining Guest Ratings · Besant Nagar &amp; OMR
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {REVIEWS.map((rev, idx) => (
              <motion.blockquote
                key={rev.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className="rounded-[24px] bg-white p-7 shadow-[0_12px_32px_rgba(27,27,27,0.07)] border border-[#1b1b1b]/10 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-sans-clean text-xs font-semibold uppercase tracking-wider text-[#f91814] tabular-nums">
                    <span>{rev.rating}</span>
                    <span className="text-[#1b1b1b]/55">Google Review</span>
                  </div>
                  <p className="font-sans-clean text-base text-[#1b1b1b] leading-relaxed">
                    “{rev.quote}”
                  </p>
                </div>

                <footer className="pt-4 border-t border-[#1b1b1b]/10">
                  <p className="font-modak text-xl text-[#1b1b1b]">{rev.author}</p>
                  <p className="font-sans-clean text-xs text-[#1b1b1b]/65">{rev.context}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram / Gallery Grid */}
      <section id="gallery" className="relative z-20 w-full px-4 sm:px-8 lg:px-[2.5vw] py-12 bg-[#f5e3cd]">
        <div className="max-w-[88rem] mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-modak text-2xl sm:text-3xl text-[#f4a804] text-stroke-small -rotate-2 w-fit">
                @PLAYBAE.CAFE
              </p>
              <h2 className="heading180 text-[#f91814] text-stroke-180 mt-1">
                TABLETOP SNAPSHOTS
              </h2>
            </div>

            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans-clean text-sm font-semibold px-5 py-2.5 rounded-full bg-[#1b1b1b] text-[#f5e3cd] hover:bg-[#f91814] transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
            >
              <span>Follow @playbae.cafe</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-square rounded-[20px] overflow-hidden bg-white p-1.5 shadow-sm border border-[#1b1b1b]/10 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#f91814]"
              >
                <div className="relative w-full h-full rounded-[15px] overflow-hidden">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4">
                    <span className="font-sans-clean text-xs text-[#ffd750] font-semibold uppercase tracking-wider">
                      {photo.category}
                    </span>
                    <span className="font-modak text-lg text-white leading-tight mt-0.5">
                      {photo.title}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={GALLERY_PHOTOS[lightboxIdx].title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#f5e3cd] rounded-3xl p-3 sm:p-4 border-4 border-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo preview"
                className="absolute -top-4 -right-4 w-11 h-11 rounded-full bg-[#f91814] text-white border-2 border-white flex items-center justify-center shadow-lg hover:bg-[#1b1b1b] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-black">
                <img
                  src={GALLERY_PHOTOS[lightboxIdx].image}
                  alt={GALLERY_PHOTOS[lightboxIdx].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 px-2 flex items-center justify-between gap-4">
                <div>
                  <p className="font-modak text-2xl text-[#f91814]">
                    {GALLERY_PHOTOS[lightboxIdx].title}
                  </p>
                  <p className="font-sans-clean text-sm text-[#1b1b1b]/75">
                    {GALLERY_PHOTOS[lightboxIdx].category} · @playbae.cafe
                  </p>
                </div>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans-clean text-xs sm:text-sm font-semibold px-4 py-2 rounded-full bg-[#1b1b1b] text-[#f5e3cd] hover:bg-[#f91814] transition-colors whitespace-nowrap shrink-0"
                >
                  Instagram
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
