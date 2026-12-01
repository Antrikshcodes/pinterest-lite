import React from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Sparkles } from 'lucide-react';
import { CategoryName, NavSection } from '../types';
import { CheetahRibbonBadge } from './CheetahMotif';

interface HeroEditorialProps {
  activeCategory: CategoryName;
  activeNav: NavSection;
  visibleCount: number;
  savedCount: number;
  onToggleSavedView: () => void;
}

export const HeroEditorial: React.FC<HeroEditorialProps> = ({
  activeCategory,
  activeNav,
  visibleCount,
  savedCount,
  onToggleSavedView,
}) => {
  const isSavedMode = activeNav === 'saved';
  const isProfileMode = activeNav === 'profile';

  return (
    <section className="mx-auto max-w-[1640px] px-4 pt-5 pb-4 sm:px-6 sm:pt-6 sm:pb-5 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col justify-between gap-3 border-b border-[#DCCBB3]/70 pb-4 sm:flex-row sm:items-end"
      >
        <div className="max-w-2xl">
          <div className="mb-2 flex flex-wrap items-center gap-2.5">
            <CheetahRibbonBadge label={isSavedMode ? 'SAVED ARCHIVE' : 'ISSUE 04 · CURATED'} />
            {activeCategory !== 'For You' && !isSavedMode && (
              <span className="rounded-full bg-[#38251D]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#38251D]">
                {activeCategory}
              </span>
            )}
          </div>

          <h1 className="font-editorial text-[34px] leading-[0.98] tracking-[-0.015em] text-[#171411] sm:text-[42px] lg:text-[46px]">
            {isSavedMode
              ? 'YOUR CURATED VAULT.'
              : isProfileMode
                ? 'ELENA SOLIS · ARCHIVE.'
                : 'COLLECT YOUR OBSESSIONS.'}
          </h1>

          <p className="mt-1.5 text-[14px] text-[#38251D]/78 sm:text-[15px]">
            {isSavedMode
              ? 'Every silhouette, space, and frame you have pinned to your personal moodboard.'
              : 'A universe of inspiration, curated by you.'}
          </p>
        </div>

        {/* Compact Editorial Meta & Quick Saved Pill */}
        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-end">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCCBB3] bg-[#F3ECE0]/70 px-3 py-1.5 text-[12px] font-medium text-[#38251D]">
            <Sparkles className="h-3.5 w-3.5 text-[#C18A50]" />
            <span>{visibleCount} frames</span>
          </span>

          <button
            type="button"
            onClick={onToggleSavedView}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all active:scale-95 ${
              isSavedMode
                ? 'bg-[#241711] text-[#F8F3EA] shadow-sm'
                : 'border border-[#38251D]/20 bg-[#F8F3EA] text-[#241711] hover:border-[#38251D] hover:bg-[#F3ECE0]'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSavedMode ? 'fill-[#C18A50] text-[#C18A50]' : ''}`} />
            <span>{isSavedMode ? 'Back to Feed' : `Saved (${savedCount})`}</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
