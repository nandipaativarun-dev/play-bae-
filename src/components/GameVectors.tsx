import React from 'react';

export const DiceVector: React.FC<{ color?: string; className?: string }> = ({
  color = '#f91814',
  className = 'w-20 h-20',
}) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <rect
      x="14"
      y="14"
      width="92"
      height="92"
      rx="20"
      fill={color}
      stroke="#1b1b1b"
      strokeWidth="5"
    />
    <rect x="20" y="20" width="80" height="80" rx="14" fill={color} />
    <circle cx="40" cy="40" r="7.5" fill="#ffffff" />
    <circle cx="80" cy="40" r="7.5" fill="#ffffff" />
    <circle cx="60" cy="60" r="7.5" fill="#ffffff" />
    <circle cx="40" cy="80" r="7.5" fill="#ffffff" />
    <circle cx="80" cy="80" r="7.5" fill="#ffffff" />
  </svg>
);

export const MeepleVector: React.FC<{ color?: string; className?: string }> = ({
  color = '#ffd750',
  className = 'w-20 h-20',
}) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <path
      d="M60 12C71 12 79 20 79 30C79 36 75 41 70 44L101 52C107 54 110 61 106 67C103 72 96 74 90 72L76 68L89 100C91 105 87 110 81 110H67L60 91L53 110H39C33 110 29 105 31 100L44 68L30 72C24 74 17 72 14 67C10 61 13 54 19 52L50 44C45 41 41 36 41 30C41 20 49 12 60 12Z"
      fill={color}
      stroke="#1b1b1b"
      strokeWidth="5"
      strokeLinejoin="round"
    />
  </svg>
);

export const PaintBrushVector: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <path
      d="M84 14L106 36L54 88L32 66L84 14Z"
      fill="#f4a804"
      stroke="#1b1b1b"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <path
      d="M32 66L54 88L43 99L21 77L32 66Z"
      fill="#ffffff"
      stroke="#1b1b1b"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <path
      d="M21 77C12 85 11 98 15 106C25 108 36 105 43 99L21 77Z"
      fill="#f91814"
      stroke="#1b1b1b"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="96" r="4" fill="#ffd750" />
  </svg>
);

export const CardVector: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <rect
      x="20"
      y="16"
      width="68"
      height="92"
      rx="12"
      transform="rotate(-8 20 16)"
      fill="#ffffff"
      stroke="#1b1b1b"
      strokeWidth="5"
    />
    <rect
      x="34"
      y="14"
      width="68"
      height="92"
      rx="12"
      transform="rotate(7 34 14)"
      fill="#ffd750"
      stroke="#1b1b1b"
      strokeWidth="5"
    />
    <path
      d="M64 42L74 58L64 74L54 58L64 42Z"
      fill="#f91814"
      stroke="#1b1b1b"
      strokeWidth="4"
      strokeLinejoin="round"
    />
  </svg>
);

export const PizzaSliceVector: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <path
      d="M22 24C48 12 76 12 98 24L60 106L22 24Z"
      fill="#ffd750"
      stroke="#1b1b1b"
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <path
      d="M19 25C48 11 76 11 101 25L95 36C72 24 48 24 25 36L19 25Z"
      fill="#f4a804"
      stroke="#1b1b1b"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    <circle cx="52" cy="52" r="7" fill="#1b1b1b" />
    <circle cx="69" cy="61" r="6" fill="#1b1b1b" />
    <circle cx="57" cy="76" r="5.5" fill="#f91814" />
  </svg>
);

export const WaveDivider: React.FC<{
  fill: string;
  flip?: boolean;
  className?: string;
}> = ({ fill, flip = false, className = '' }) => (
  <div
    className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
      flip ? 'rotate-180' : ''
    } ${className}`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-[38px] sm:h-[64px] md:h-[82px]">
      <path
        d="M0,45 C120,90 240,0 360,45 C480,90 600,0 720,45 C840,90 960,0 1080,45 C1200,90 1320,0 1440,45 L1440,90 L0,90 Z"
        fill={fill}
      />
    </svg>
  </div>
);
