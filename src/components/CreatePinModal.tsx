import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, Sparkles, X } from 'lucide-react';
import { CategoryName, PinItem } from '../types';
import { CATEGORIES } from '../data/pins';

interface CreatePinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatePin: (pin: PinItem) => void;
}

const PRESET_IMAGES = [
  {
    label: 'Warm Architecture',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
  },
  {
    label: 'Editorial Fashion',
    url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85',
  },
  {
    label: 'Espresso Interior',
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85',
  },
  {
    label: 'Desert Wallpaper',
    url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=85',
  },
];

const ASPECT_OPTIONS = [
  { label: 'Portrait (2:3)', ratio: '2 / 3', weight: 1.5 },
  { label: 'Editorial (3:4)', ratio: '3 / 4', weight: 1.33 },
  { label: 'Square (1:1)', ratio: '1 / 1', weight: 1.0 },
  { label: 'Tall (9:15)', ratio: '9 / 15', weight: 1.66 },
];

export const CreatePinModal: React.FC<CreatePinModalProps> = ({
  isOpen,
  onClose,
  onCreatePin,
}) => {
  const selectableCategories = CATEGORIES.filter(
    (c): c is Exclude<CategoryName, 'For You'> => c !== 'For You'
  );

  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryName, 'For You'>>('Fashion');
  const [board, setBoard] = useState('Personal Obsessions');
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0].url);
  const [aspectIdx, setAspectIdx] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const chosenAspect = ASPECT_OPTIONS[aspectIdx];
    const newPin: PinItem = {
      id: `pin-custom-${Date.now()}`,
      title: title.trim(),
      caption: caption.trim() || 'Curated directly into your CHEETAH visual archive.',
      category,
      imageUrl: imageUrl.trim() || PRESET_IMAGES[0].url,
      fallbackColor: '#C18A50',
      aspectRatio: chosenAspect.ratio,
      heightWeight: chosenAspect.weight,
      creator: {
        name: 'Elena Solis',
        handle: '@elena.archive',
        avatarUrl:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
      },
      savesCount: 1,
      board: board.trim() || 'Personal Archive',
      variant: 'editorial',
      featuredTag: 'Just Added',
    };

    onCreatePin(newPin);
    setTitle('');
    setCaption('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-pin-heading"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171411]/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DCCBB3] bg-[#F8F3EA] shadow-[0_28px_80px_rgba(23,20,17,0.3)] md:grid-cols-5"
          >
            {/* Left Live Preview */}
            <div className="hidden flex-col justify-between bg-[#241711] p-5 text-[#F8F3EA] md:col-span-2 md:flex">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="cheetah-accent-surface h-3.5 w-6 rounded-full" />
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#DCCBB3] uppercase">
                    Live Preview
                  </span>
                </div>
                <div
                  className="overflow-hidden rounded-2xl border border-[#C18A50]/30 bg-[#38251D]"
                  style={{ aspectRatio: ASPECT_OPTIONS[aspectIdx].ratio }}
                >
                  <img
                    src={imageUrl || PRESET_IMAGES[0].url}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-3">
                <p className="font-editorial text-xl leading-tight">
                  {title || 'Untitled Obsession'}
                </p>
                <p className="mt-1 text-[11px] text-[#DCCBB3]/75">{board || 'Archive'}</p>
              </div>
            </div>

            {/* Right Form */}
            <form onSubmit={handleSubmit} className="p-6 md:col-span-3">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 id="create-pin-heading" className="font-editorial text-3xl text-[#171411]">
                    Pin a New Obsession
                  </h2>
                  <p className="text-[12px] text-[#38251D]/70">
                    Add a frame directly to the CHEETAH discovery feed.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCCBB3] text-[#38251D] transition-colors hover:bg-[#241711] hover:text-[#F8F3EA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.1em] text-[#38251D] uppercase">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Sculptural Espresso Lounge"
                    className="w-full rounded-xl border border-[#DCCBB3] bg-[#FFFDF9] px-3.5 py-2.5 text-[13.5px] text-[#171411] placeholder:text-[#38251D]/45 focus:border-[#38251D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.1em] text-[#38251D] uppercase">
                    Editorial Caption
                  </label>
                  <textarea
                    rows={2}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Describe the light, material, silhouette, or mood..."
                    className="w-full resize-none rounded-xl border border-[#DCCBB3] bg-[#FFFDF9] px-3.5 py-2 text-[13px] text-[#171411] placeholder:text-[#38251D]/45 focus:border-[#38251D] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold tracking-[0.1em] text-[#38251D] uppercase">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as Exclude<CategoryName, 'For You'>)
                      }
                      className="w-full rounded-xl border border-[#DCCBB3] bg-[#FFFDF9] px-3 py-2.5 text-[13px] text-[#171411] focus:border-[#38251D] focus:outline-none"
                    >
                      {selectableCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold tracking-[0.1em] text-[#38251D] uppercase">
                      Format
                    </label>
                    <select
                      value={aspectIdx}
                      onChange={(e) => setAspectIdx(Number(e.target.value))}
                      className="w-full rounded-xl border border-[#DCCBB3] bg-[#FFFDF9] px-3 py-2.5 text-[13px] text-[#171411] focus:border-[#38251D] focus:outline-none"
                    >
                      {ASPECT_OPTIONS.map((opt, idx) => (
                        <option key={opt.label} value={idx}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.1em] text-[#38251D] uppercase">
                    Image URL or Preset
                  </label>
                  <div className="relative">
                    <ImagePlus className="absolute top-3 left-3 h-4 w-4 text-[#38251D]/55" />
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full rounded-xl border border-[#DCCBB3] bg-[#FFFDF9] py-2.5 pr-3 pl-9 text-[12.5px] text-[#171411] focus:border-[#38251D] focus:outline-none"
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PRESET_IMAGES.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setImageUrl(preset.url)}
                        className={`rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-colors ${
                          imageUrl === preset.url
                            ? 'bg-[#38251D] text-[#F8F3EA]'
                            : 'border border-[#DCCBB3] bg-[#F3ECE0] text-[#38251D] hover:border-[#C18A50]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold tracking-[0.1em] text-[#38251D] uppercase">
                    Board Name
                  </label>
                  <input
                    type="text"
                    value={board}
                    onChange={(e) => setBoard(e.target.value)}
                    className="w-full rounded-xl border border-[#DCCBB3] bg-[#FFFDF9] px-3.5 py-2 text-[13px] text-[#171411] focus:border-[#38251D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#DCCBB3] px-4 py-2 text-[13px] font-medium text-[#38251D] transition-colors hover:bg-[#EFE6D8]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#241711] px-5 py-2 text-[13px] font-semibold text-[#F8F3EA] shadow-md transition-all hover:bg-[#38251D] active:scale-95"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#C18A50]" />
                  Publish Pin
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
