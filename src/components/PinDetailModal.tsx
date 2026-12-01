import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Check, Share2, X } from 'lucide-react';
import { PinItem } from '../types';

interface PinDetailModalProps {
  pin: PinItem | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
}

export const PinDetailModal: React.FC<PinDetailModalProps> = ({
  pin,
  isSaved,
  onClose,
  onToggleSave,
}) => {
  return (
    <AnimatePresence>
      {pin && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={pin.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171411]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-[#DCCBB3] bg-[#F8F3EA] shadow-[0_32px_90px_rgba(23,20,17,0.35)] md:grid-cols-12"
          >
            {/* Image Showcase */}
            <div className="flex max-h-[52vh] items-center justify-center overflow-hidden bg-[#241711] md:col-span-7 md:max-h-[88vh]">
              <img
                src={pin.imageUrl}
                alt={pin.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Editorial Details */}
            <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#DCCBB3] bg-[#F3ECE0] px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-[#38251D] uppercase">
                    <span className="cheetah-accent-surface h-2.5 w-4 rounded-full" />
                    {pin.category}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href).catch(() => {});
                      }}
                      aria-label="Copy link"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCCBB3] text-[#38251D] transition-colors hover:bg-[#EFE6D8]"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close detail view"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCCBB3] text-[#38251D] transition-colors hover:bg-[#241711] hover:text-[#F8F3EA]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <h2 className="font-editorial mt-5 text-[34px] leading-[1.03] text-[#171411]">
                  {pin.title}
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-[#38251D]/80">
                  {pin.caption}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#38251D]/8 px-3 py-1 text-[11px] font-medium text-[#38251D]">
                    Board: {pin.board}
                  </span>
                  {pin.subcategories?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#DCCBB3] px-3 py-1 text-[11px] text-[#38251D]/75"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-[#DCCBB3]/70 pt-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={pin.creator.avatarUrl}
                      alt={pin.creator.name}
                      className="h-10 w-10 rounded-full border border-[#C18A50]/50 object-cover"
                    />
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#171411]">
                        {pin.creator.name}
                      </p>
                      <p className="text-[11.5px] text-[#38251D]/65">{pin.creator.handle}</p>
                    </div>
                  </div>
                  <span className="text-[12px] font-medium text-[#38251D]/65">
                    {(pin.savesCount + (isSaved ? 1 : 0)).toLocaleString()} saves
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSave(pin.id)}
                  className={`flex w-full items-center justify-center gap-2 rounded-full py-3 text-[13.5px] font-semibold transition-all active:scale-[0.98] ${
                    isSaved
                      ? 'bg-[#C18A50] text-[#171411] hover:bg-[#cf975d]'
                      : 'bg-[#241711] text-[#F8F3EA] hover:bg-[#38251D]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                      Saved to Vault
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4" />
                      Save to Vault
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
