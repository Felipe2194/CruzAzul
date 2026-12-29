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
        className={`${compact ? 'icon-box-sm' : 'icon-box'} ${
          inverted
            ? 'border border-white/20 bg-white/12'
            : 'bg-cruz-900 shadow-sm'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 28 28"
          className={compact ? 'h-5 w-5' : 'h-6 w-6'}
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
            compact ? 'text-[15px]' : 'text-base sm:text-[17px]'
          } ${inverted ? 'text-white' : 'text-cruz-950'}`}
        >
          Sanatorio Cruz Azul
        </span>
        <span
          className={`block text-[11px] font-medium uppercase tracking-wider ${
            inverted ? 'text-cruz-100/85' : 'text-slate-500'
          }`}
        >
          Villa María · Córdoba
        </span>
      </div>
    </div>
  );
};
