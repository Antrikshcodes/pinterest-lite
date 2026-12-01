import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bookmark, Check } from 'lucide-react';
import { PinItem } from '../types';

interface PinCardProps {
  pin: PinItem;
  index: number;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenPin: (pin: PinItem) => void;
}

export const PinCard: React.FC<PinCardProps> = ({
  pin,
  index,
  isSaved,
  onToggleSave,
  onOpenPin,
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isSpotlight = pin.variant === 'spotlight';
  const isClean = pin.variant === 'clean';
  const isMinimalMeta = pin.variant === 'minimal-meta';

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.035, 0.38),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative break-inside-avoid ${
        isSpotlight
          ? 'rounded-[22px] bg-[#241711] p-2 text-[#F8F3EA] shadow-[0_14px_34px_rgba(36,23,17,0.18)]'
          : ''
      }`}
    >
      {/* Spotlight Header Strip */}
      {isSpotlight && (
        <div className="mb-2 flex items-center justify-between px-1.5 pt-0.5">
          <div className="flex items-center gap-2">
            <span
              className="cheetah-accent-surface inline-block h-3 w-5 rounded-full border border-[#F8F3EA]/20"
              aria-hidden="true"
            />
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[#DCCBB3] uppercase">
              {pin.featuredTag || 'Cheetah Edit'}
            </span>
          </div>
          <span className="text-[10px] font-medium text-[#C18A50]">{pin.board}</span>
        </div>
      )}

      {/* Image Container */}
      <div
        onClick={() => onOpenPin(pin)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenPin(pin);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Inspect ${pin.title}`}
        style={{
          aspectRatio: pin.aspectRatio,
          backgroundColor: pin.fallbackColor,
        }}
        className={`relative w-full cursor-pointer overflow-hidden transition-shadow duration-300 ${
          isSpotlight
            ? 'rounded-[16px]'
            : 'rounded-[20px] border border-[#DCCBB3]/55 group-hover:shadow-[0_18px_40px_rgba(36,23,17,0.15)]'
        }`}
      >
        {/* Warm Shimmer Placeholder while loading */}
        {!imgLoaded && !imgError && (
          <div className="skeleton-warm absolute inset-0" aria-hidden="true" />
        )}

        {/* Fallback Editorial Frame if image URL ever fails */}
        {imgError ? (
          <div
            className="flex h-full w-full flex-col justify-between p-5"
            style={{ backgroundColor: pin.fallbackColor }}
          >
            <span className="cheetah-accent-surface h-4 w-8 rounded-full border border-[#241711]/30" />
            <div>
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#F8F3EA]/80 uppercase">
                {pin.category}
              </span>
              <p className="font-editorial mt-1 text-2xl leading-tight text-[#F8F3EA]">
                {pin.title}
              </p>
            </div>
          </div>
        ) : (
          <img
            src={pin.imageUrl}
            alt={pin.title}
            loading="lazy"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              setImgLoaded(true);
            }}
            className={`h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.045] ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Hover Scrim Overlay */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171411]/75 via-[#171411]/15 to-[#171411]/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />

        {/* Top Bar Inside Card (Board Pill + Save Button) */}
        <div className="absolute inset-x-2.5 top-2.5 z-10 flex items-center justify-between gap-2 sm:inset-x-3 sm:top-3">
          <span className="hidden max-w-[56%] truncate translate-y-1 rounded-full bg-[#171411]/65 px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] text-[#F8F3EA] uppercase opacity-0 backdrop-blur-sm transition-all duration-250 sm:inline-block sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
            {pin.board}
          </span>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(pin.id);
            }}
            aria-label={isSaved ? `Unsave ${pin.title}` : `Save ${pin.title}`}
            aria-pressed={isSaved}
            className={`ml-auto shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11.5px] font-semibold shadow-md transition-all duration-200 sm:gap-1.5 sm:px-3.5 sm:text-[12px] ${
              isSaved
                ? 'bg-[#C18A50] text-[#171411] opacity-100 hover:bg-[#d19a5f]'
                : 'translate-y-1 bg-[#241711]/92 text-[#F8F3EA] opacity-95 hover:bg-[#171411] sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100'
            }`}
          >
            {isSaved ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Save</span>
              </>
            )}
          </motion.button>
        </div>

        {/* Hover Bottom Caption for 'clean' variant */}
        {isClean && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-end justify-between gap-2 translate-y-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="min-w-0">
              <p className="truncate font-editorial text-[20px] leading-tight text-[#F8F3EA]">
                {pin.title}
              </p>
              <p className="truncate text-[11px] text-[#DCCBB3]">{pin.creator.handle}</p>
            </div>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F8F3EA]/90 text-[#171411]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        )}
      </div>

      {/* Card Footer Variations (never identical) */}
      {!isClean && (
        <div className={`px-1 pt-2.5 ${isSpotlight ? 'pb-1 text-[#F8F3EA]' : 'pb-1'}`}>
          <div className="flex items-start justify-between gap-2">
            <h3
              onClick={() => onOpenPin(pin)}
              className={`cursor-pointer text-[13.5px] leading-snug font-semibold transition-colors ${
                isSpotlight
                  ? 'text-[#F8F3EA] hover:text-[#C18A50]'
                  : 'text-[#171411] hover:text-[#38251D]'
              }`}
            >
              {pin.title}
            </h3>
            {isMinimalMeta && (
              <span className="shrink-0 rounded-full border border-[#DCCBB3] bg-[#F3ECE0] px-2 py-0.5 text-[10px] font-semibold text-[#38251D]/80">
                {pin.category}
              </span>
            )}
          </div>

          {!isMinimalMeta && (
            <p
              className={`mt-0.5 line-clamp-2 text-[12px] leading-relaxed ${
                isSpotlight ? 'text-[#DCCBB3]/80' : 'text-[#38251D]/72'
              }`}
            >
              {pin.caption}
            </p>
          )}

          {/* Creator Attribution */}
          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <img
                src={pin.creator.avatarUrl}
                alt={pin.creator.name}
                loading="lazy"
                className="h-5 w-5 shrink-0 rounded-full border border-[#DCCBB3]/60 object-cover"
              />
              <span
                className={`truncate text-[11.5px] font-medium ${
                  isSpotlight ? 'text-[#DCCBB3]' : 'text-[#38251D]/75'
                }`}
              >
                {pin.creator.name}
              </span>
            </div>

            <span
              className={`shrink-0 text-[11px] font-medium ${
                isSpotlight ? 'text-[#C18A50]' : 'text-[#38251D]/55'
              }`}
            >
              {(pin.savesCount + (isSaved ? 1 : 0)).toLocaleString()} saves
            </span>
          </div>
        </div>
      )}
    </motion.article>
  );
};
