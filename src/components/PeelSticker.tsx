import React from 'react';

interface PeelStickerProps {
  src: string;
  alt: string;
  className?: string;
}

export const PeelSticker: React.FC<PeelStickerProps> = ({ src, alt, className = '' }) => {
  return (
    <div className={`sticker-wrapper cursor-pointer ${className}`} title="Hover to peel sticker">
      <div className="sticker-container">
        <div className="sticker-main rounded-3xl overflow-hidden bg-[#f5e3cd]">
          <img
            src={src}
            alt={alt}
            draggable={false}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>
        <div className="sticker-flap rounded-3xl overflow-hidden bg-[#f5e3cd]" aria-hidden="true">
          <img
            src={src}
            alt=""
            draggable={false}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain mix-blend-multiply"
          />
        </div>
      </div>
    </div>
  );
};
