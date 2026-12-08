import React from 'react';
import { RollingText } from './RollingText';

interface BlobButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'red' | 'black' | 'mustard';
  className?: string;
}

export const BlobButton: React.FC<BlobButtonProps> = ({
  label,
  onClick,
  href,
  target,
  rel,
  variant = 'red',
  className = '',
}) => {
  const fillMap = {
    red: '#f91814',
    black: '#1b1b1b',
    mustard: '#f4a804',
  };

  const textColorMap = {
    red: 'text-white',
    black: 'text-[#f5e3cd]',
    mustard: 'text-[#1b1b1b]',
  };

  const content = (
    <span className="relative inline-flex items-center justify-center group px-8 py-4 sm:px-11 sm:py-5 cursor-pointer select-none transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95">
      <svg
        viewBox="0 0 260 96"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full drop-shadow-[0_6px_0_rgba(27,27,27,0.18)] transition-transform duration-300 group-hover:rotate-[-1.5deg] group-hover:scale-[1.03]"
      >
        <path
          d="M24,14 C65,2 195,4 236,16 C255,22 258,42 254,58 C249,78 232,89 194,91 C146,94 68,94 28,86 C7,82 2,64 4,44 C6,26 11,18 24,14 Z"
          fill={fillMap[variant]}
          stroke="#ffffff"
          strokeWidth="5"
        />
      </svg>
      <span
        className={`relative z-10 font-mouse-memoirs tracking-wide uppercase text-xl sm:text-2xl md:text-[1.65vw] whitespace-nowrap shrink-0 ${textColorMap[variant]}`}
      >
        <RollingText text={label} />
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b1b1b] ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-block bg-transparent border-none p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b1b1b] ${className}`}
    >
      {content}
    </button>
  );
};
