import React from 'react';

interface CruzAzulLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export const CruzAzulLogo: React.FC<CruzAzulLogoProps> = ({
  inverted = false,
  compact = false,
}) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`flex items-center justify-center rounded-xl shrink-0 transition-transform ${
          compact ? 'w-9 h-9' : 'w-10 h-10'
        } ${
          inverted
            ? 'bg-white/12 ring-1 ring-white/20'
            : 'bg-cruz-900 shadow-sm shadow-cruz-900/20'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 28 28"
          className={compact ? 'w-5 h-5' : 'w-6 h-6'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="11"
            y="4"
            width="6"
            height="20"
            rx="1.8"
            fill={inverted ? '#DCE9FA' : '#FFFFFF'}
          />
          <rect
            x="4"
            y="11"
            width="20"
            height="6"
            rx="1.8"
            fill={inverted ? '#FFFFFF' : '#7CB3F5'}
          />
          <circle cx="14" cy="14" r="2.2" fill={inverted ? '#0B2A55' : '#1351A3'} />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block font-display font-bold tracking-tight ${
            compact ? 'text-[15px]' : 'text-[16px] sm:text-[17px]'
          } ${inverted ? 'text-white' : 'text-cruz-950'}`}
        >
          Sanatorio Cruz Azul
        </span>
        <span
          className={`block text-[11px] font-medium tracking-wide uppercase ${
            inverted ? 'text-cruz-100/80' : 'text-slate-500'
          }`}
        >
          Villa María · Córdoba
        </span>
      </div>
    </div>
  );
};
