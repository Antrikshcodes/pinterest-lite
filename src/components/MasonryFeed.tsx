import React, { useEffect, useMemo, useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { PinItem } from '../types';
import { PinCard } from './PinCard';

interface MasonryFeedProps {
  pins: PinItem[];
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onOpenPin: (pin: PinItem) => void;
  onResetFilters: () => void;
}

function getColumnCount(width: number): number {
  if (width >= 1440) return 5;
  if (width >= 1120) return 4;
  if (width >= 768) return 3;
  return 2;
}

export const MasonryFeed: React.FC<MasonryFeedProps> = ({
  pins,
  savedIds,
  onToggleSave,
  onOpenPin,
  onResetFilters,
}) => {
  const [columnCount, setColumnCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getColumnCount(window.innerWidth) : 4
  );

  useEffect(() => {
    const handleResize = () => {
      setColumnCount(getColumnCount(window.innerWidth));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Balanced shortest-column distribution preserves left-to-right editorial rhythm
  // while keeping varied aspect ratios crisp and gap-free.
  const columns = useMemo(() => {
    const cols: { items: { pin: PinItem; index: number }[]; height: number }[] = Array.from(
      { length: columnCount },
      () => ({ items: [], height: 0 })
    );

    pins.forEach((pin, index) => {
      let shortestIdx = 0;
      for (let i = 1; i < cols.length; i++) {
        if (cols[i].height < cols[shortestIdx].height) {
          shortestIdx = i;
        }
      }
      const extraMetaWeight = pin.variant === 'clean' ? 0 : 0.32;
      cols[shortestIdx].items.push({ pin, index });
      cols[shortestIdx].height += pin.heightWeight + extraMetaWeight;
    });

    return cols;
  }, [pins, columnCount]);

  if (pins.length === 0) {
    return (
      <div className="mx-auto my-12 flex max-w-md flex-col items-center rounded-3xl border border-[#DCCBB3] bg-[#F3ECE0]/70 px-6 py-12 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#241711] text-[#C18A50]">
          <Compass className="h-6 w-6" />
        </div>
        <h2 className="font-editorial text-3xl text-[#171411]">No frames match this edit</h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#38251D]/75">
          Try another keyword, switch categories, or reset your filters to browse the full CHEETAH archive.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#241711] px-5 py-2.5 text-[13px] font-semibold text-[#F8F3EA] transition-transform hover:bg-[#38251D] active:scale-95"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Feed
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="Curated visual discovery feed"
      className="mx-auto max-w-[1640px] px-4 pb-24 sm:px-6 md:pb-14 lg:px-8"
    >
      <div
        className="grid items-start gap-4 sm:gap-5"
        style={{
          gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
        }}
      >
        {columns.map((col, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-5 sm:gap-6">
            {col.items.map(({ pin, index }) => (
              <PinCard
                key={pin.id}
                pin={pin}
                index={index}
                isSaved={savedIds.has(pin.id)}
                onToggleSave={onToggleSave}
                onOpenPin={onOpenPin}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
