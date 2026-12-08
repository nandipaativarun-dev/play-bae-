import React from 'react';
import { MapPin, Clock, Phone, Mail, ExternalLink } from 'lucide-react';
import { CAFE_ASSETS } from '../data/assets';
import { LOCATIONS } from '../data/cafeData';
import { BlobButton } from './BlobButton';
import { PeelSticker } from './PeelSticker';
import { PopText } from './PopText';

interface LocationsAndCtaSectionProps {
  onOpenBooking: (mode: 'reserve' | 'order') => void;
}

export const LocationsAndCtaSection: React.FC<LocationsAndCtaSectionProps> = ({
  onOpenBooking,
}) => {
  return (
    <>
      {/* Signature cravburgers.shop #cta 2-column split */}
      <section className="relative z-20 w-full self-pad bg-[#f5e3cd] overflow-x-clip">
        <div className="max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch relative">
          <div className="lg:col-span-6 flex flex-col justify-center items-center lg:items-start text-center lg:text-left space-y-5 relative z-10">
            <p className="text-[#f91814] lg:-rotate-6 uppercase text-stroke-180 font-modak leading-[0.9] text-3xl sm:text-5xl lg:text-[2.8vw]">
              FEEL THE VIBE
            </p>
            <PopText
              as="h2"
              text="PUT PHONES DOWN"
              className="text-[#f91814] text-stroke-180 heading300 uppercase leading-[0.8]"
            />
            <p className="text40 max-w-lg text-[#1b1b1b] leading-snug">
              Grab a booth by Elliot’s Beach or drop into Thoraipakkam. Pick a game, swirl some paint, and let our kitchen keep the table warm.
            </p>
            <div className="pt-2">
              <BlobButton
                label="Book Your Table"
                variant="red"
                onClick={() => onOpenBooking('reserve')}
              />
            </div>

            <div className="hidden lg:block w-36 pt-4">
              <PeelSticker
                src={CAFE_ASSETS.stickerMascot}
                alt="Play Bae Cafe collectible sticker"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-[380px] sm:h-[480px] lg:h-full min-h-[440px] rounded-[28px] overflow-hidden border-4 border-white shadow-[0_22px_54px_rgba(27,27,27,0.14)] bg-white">
              <img
                src={CAFE_ASSETS.realBesantSeaView}
                alt="Play Bae Cafe Besant Nagar sea-facing balcony overlooking Elliot's Beach"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Two Chennai Locations with Google Maps Embeds */}
      <section id="locations" className="relative z-20 w-full self-pad bg-[#f5e3cd]">
        <div className="max-w-[88rem] mx-auto">
          <div className="space-y-2 mb-10">
            <p className="text-[#f4a804] -rotate-4 uppercase text-stroke-180 text-2xl sm:text-4xl lg:text-[2.6vw] font-modak leading-[0.9] w-fit">
              TWO CHENNAI SPOTS
            </p>
            <PopText
              as="h2"
              text="VISIT PLAY BAE"
              className="text-[#f91814] text-stroke-180 heading300 uppercase leading-[0.8]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {LOCATIONS.map((branch) => (
              <article
                key={branch.id}
                className="rounded-[28px] bg-white p-6 sm:p-8 shadow-[0_16px_40px_rgba(27,27,27,0.08)] border border-[#1b1b1b]/10 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div>
                    <p className="font-sans-clean text-xs font-semibold uppercase tracking-wider text-[#f91814]">
                      {branch.badge}
                    </p>
                    <h3 className="font-modak text-3xl sm:text-4xl text-[#1b1b1b] mt-1">
                      {branch.name}
                    </h3>
                    <p className="font-sans-clean text-sm text-[#1b1b1b]/75 mt-2 leading-relaxed">
                      {branch.highlight}
                    </p>
                  </div>

                  {/* Interactive Google Map Embed */}
                  <div className="w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-[#1b1b1b]/15 bg-[#f5e3cd]">
                    <iframe
                      title={`${branch.name} Google Map`}
                      src={branch.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                    />
                  </div>

                  <div className="space-y-2.5 font-sans-clean text-sm text-[#1b1b1b] pt-1">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#f91814] shrink-0 mt-1" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#f91814] shrink-0" />
                      <span className="tabular-nums">{branch.hours}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      <a
                        href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-2 hover:text-[#f91814] transition-colors font-medium tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#f91814]" />
                        <span>{branch.phone}</span>
                      </a>
                      <a
                        href={`mailto:${branch.email}`}
                        className="inline-flex items-center gap-2 hover:text-[#f91814] transition-colors font-medium"
                      >
                        <Mail className="w-4 h-4 text-[#f91814]" />
                        <span>{branch.email}</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1b1b1b]/10">
                  <a
                    href={branch.zomatoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f91814] hover:bg-[#1b1b1b] text-white font-sans-clean text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                  >
                    <span>Book on Zomato</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={branch.swiggyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#ffd750] hover:bg-[#f4a804] text-[#1b1b1b] font-sans-clean text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                  >
                    <span>Swiggy Dineout</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={branch.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#1b1b1b]/20 hover:border-[#1b1b1b] text-[#1b1b1b] font-sans-clean text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
