import React from 'react';

interface CheetahSpotEmblemProps {
  className?: string;
  size?: number;
}

/**
 * Custom editorial rosette emblem — the signature CHEETAH mark.
 */
export const CheetahSpotEmblem: React.FC<CheetahSpotEmblemProps> = ({
  className = '',
  size = 34,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#241711" />
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="11"
        stroke="#C18A50"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Organic cheetah rosette cluster */}
      <path
        d="M12.8 11.4C15.1 9.5 18.4 10.6 19.1 13.1C19.8 15.6 17.7 18.6 14.9 18.9C12.1 19.2 9.8 17.1 10.3 14.4C10.6 12.9 11.5 12.4 12.8 11.4Z"
        fill="#C18A50"
      />
      <circle cx="14.7" cy="14.8" r="2.1" fill="#241711" />

      <path
        d="M25.2 9.8C27.9 9.5 30.3 11.5 30.1 14.1C29.9 16.7 27.3 18.5 24.8 18.1C22.4 17.7 21.1 15.2 21.8 12.8C22.2 11.3 23.4 10 25.2 9.8Z"
        fill="#DCCBB3"
      />
      <circle cx="25.8" cy="13.9" r="1.9" fill="#241711" />

      <path
        d="M18.4 21.4C21.6 20.1 25.3 21.9 25.9 25.1C26.5 28.3 23.8 31.3 20.4 31.1C17.1 30.9 14.9 28.3 15.3 25.2C15.5 23.4 16.5 22.2 18.4 21.4Z"
        fill="#C18A50"
      />
      <circle cx="20.4" cy="26.1" r="2.4" fill="#241711" />

      <circle cx="10.8" cy="25.3" r="1.7" fill="#C18A50" fillOpacity="0.85" />
      <circle cx="30.2" cy="24.2" r="1.8" fill="#DCCBB3" fillOpacity="0.85" />
      <circle cx="29.4" cy="30.1" r="1.3" fill="#C18A50" fillOpacity="0.7" />
    </svg>
  );
};

/**
 * Small organic leopard rosette strip for selective editorial accents.
 */
export const CheetahRibbonBadge: React.FC<{ label?: string; className?: string }> = ({
  label = 'AW26 ARCHIVE',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[#38251D]/20 bg-[#F3ECE0] px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#38251D] uppercase ${className}`}
    >
      <span
        className="cheetah-accent-surface inline-block h-3.5 w-6 rounded-full border border-[#241711]/30"
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
};
