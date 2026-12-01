import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { CategoryName } from '../types';

interface CategoryBarProps {
  categories: CategoryName[];
  activeCategory: CategoryName;
  onSelectCategory: (category: CategoryName) => void;
}

export const CategoryBar: React.FC<CategoryBarProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 220, behavior: 'smooth' });
  };

  return (
    <div className="relative border-b border-[#DCCBB3]/45 bg-[#F8F3EA]">
      <div className="mx-auto flex max-w-[1640px] items-center px-4 py-3 sm:px-6 lg:px-8">
        <div
          ref={scrollRef}
          role="tablist"
          aria-label="Discovery categories"
          className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto pr-8"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`relative shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 active:scale-95 ${
                  isActive
                    ? 'text-[#F8F3EA]'
                    : 'border border-[#DCCBB3]/85 bg-[#F3ECE0]/60 text-[#38251D]/85 hover:border-[#C18A50]/60 hover:bg-[#EFE4D4] hover:text-[#171411]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#38251D] shadow-[0_4px_14px_rgba(36,23,17,0.2)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C18A50]" />
                  )}
                  {category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Subtle horizontal scroll cue */}
        <button
          type="button"
          onClick={scrollRight}
          aria-label="Scroll categories right"
          className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DCCBB3] bg-[#F8F3EA] text-[#38251D]/75 transition-colors hover:border-[#38251D] hover:text-[#171411] sm:flex"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
