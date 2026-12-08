import React from 'react';
import { MessageCircle } from 'lucide-react';
import { LINKS } from '../data/cafeData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={LINKS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Play Bae Cafe on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[990] flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1b1b1b] text-[#1b1b1b] hover:text-white border-2 border-white shadow-[0_10px_28px_rgba(27,27,27,0.22)] transition-all duration-200 hover:scale-105 cursor-pointer"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="font-sans-clean text-xs sm:text-sm font-bold whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
};
