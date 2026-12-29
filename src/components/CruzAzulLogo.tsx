import React from 'react';

interface CruzAzulLogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md';
}

/**
 * Recreación vectorial del emblema visible en la fachada del Sanatorio Cruz Azul
 * (aro circular abierto + cruz institucional + monograma serif CA).
 */
export const CruzAzulLogo: React.FC<CruzAzulLogoProps> = ({
  inverted = false,
  size = 'md',
}) => {
  const boxSize = size === 'sm' ? 'h-11 w-11' : 'h-12 w-12';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${boxSize} flex shrink-0 items-center justify-center rounded-lg ${
          inverted
            ? 'border border-white/30 bg-white/10'
            : 'bg-cruz-900'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 40"
          className="h-9 w-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M28.5 10.6A12.8 12.8 0 1 0 28.5 29.4"
            stroke={inverted ? '#C7DFFA' : '#94BFF2'}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M17.2 9.5h6.6v6.7h6.7v7.6h-6.7v6.7h-6.6v-6.7h-6.7v-7.6h6.7z"
            fill="#FFFFFF"
          />
          <text
            x="20.5"
            y="24"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="11.2"
            fontWeight="700"
            letterSpacing="-0.7"
            fill="#0B2A55"
          >
            CA
          </text>
        </svg>
      </div>

      <div className="leading-tight">
        <span
          className={`block font-display font-bold tracking-tight ${
            size === 'sm' ? 'text-lg' : 'text-xl'
          } ${inverted ? 'text-white' : 'text-cruz-950'}`}
        >
          Cruz Azul
        </span>
        <span
          className={`block text-xs font-semibold ${
            inverted ? 'text-cruz-100' : 'text-cruz-800'
          }`}
        >
          Sanatorio · Villa María
        </span>
      </div>
    </div>
  );
};
