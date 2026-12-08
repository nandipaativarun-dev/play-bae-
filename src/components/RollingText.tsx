import React from 'react';

interface RollingTextProps {
  text: string;
  className?: string;
}

export const RollingText: React.FC<RollingTextProps> = ({ text, className = '' }) => {
  return (
    <span className={`overflow-hidden relative inline-block group ${className}`}>
      <span className="block group-hover:-translate-y-full translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
        {text}
      </span>
      <span
        className="block absolute inset-0 w-full h-full group-hover:translate-y-0 translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        aria-hidden="true"
      >
        {text}
      </span>
    </span>
  );
};
