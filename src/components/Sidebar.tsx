import React from 'react';
import { motion } from 'framer-motion';
import {
  Bookmark,
  Compass,
  Home,
  Plus,
  User,
} from 'lucide-react';
import { NavSection } from '../types';
import { CheetahSpotEmblem } from './CheetahMotif';

interface SidebarProps {
  activeNav: NavSection;
  onSelectNav: (nav: NavSection) => void;
  onOpenCreate: () => void;
  savedCount: number;
}

interface NavItemConfig {
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const NAV_ITEMS: NavItemConfig[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'create', label: 'Create', icon: Plus },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeNav,
  onSelectNav,
  onOpenCreate,
  savedCount,
}) => {
  const handleClick = (id: NavSection) => {
    if (id === 'create') {
      onOpenCreate();
      return;
    }
    onSelectNav(id);
  };

  return (
    <>
      {/* Desktop & Tablet Fixed Sidebar */}
      <aside
        aria-label="Primary Navigation"
        className="fixed top-0 left-0 z-40 hidden h-screen flex-col justify-between border-r border-[#DCCBB3]/70 bg-[#F8F3EA] px-3 py-6 md:flex md:w-[80px] xl:w-[224px] xl:px-5"
      >
        <div>
          {/* Custom CHEETAH Wordmark / Logo */}
          <button
            type="button"
            onClick={() => onSelectNav('home')}
            className="group mb-8 flex w-full items-center justify-center gap-3 rounded-2xl px-1 py-1.5 text-left transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98] xl:justify-start"
            aria-label="CHEETAH Home"
          >
            <CheetahSpotEmblem
              size={36}
              className="shrink-0 shadow-sm transition-transform duration-300 group-hover:rotate-[-4deg]"
            />
            <div className="hidden xl:block">
              <div className="flex items-center gap-1.5">
                <span className="font-editorial text-[26px] leading-none tracking-[0.06em] text-[#171411]">
                  CHEETAH
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#C18A50]" />
              </div>
              <p className="mt-0.5 text-[9px] font-semibold tracking-[0.22em] text-[#38251D]/65 uppercase">
                Visual Archive
              </p>
            </div>
          </button>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              const isCreate = item.id === 'create';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  title={item.label}
                  className={`group relative flex items-center justify-center gap-3.5 rounded-2xl px-3 py-3 text-sm font-medium transition-colors duration-200 xl:justify-start xl:px-3.5 ${
                    isActive
                      ? 'text-[#F8F3EA]'
                      : isCreate
                        ? 'text-[#38251D] hover:bg-[#EFE6D8]'
                        : 'text-[#38251D]/80 hover:bg-[#EFE6D8]/80 hover:text-[#171411]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebarActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-[#241711] shadow-[0_6px_18px_rgba(36,23,17,0.16)]"
                    />
                  )}

                  {/* Subtle signature leopard spot indicator on active item */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="cheetah-accent-surface relative z-10 hidden h-5 w-1.5 rounded-full xl:block"
                    />
                  )}

                  <span
                    className={`relative z-10 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                      isCreate && !isActive
                        ? 'rounded-lg border border-[#38251D]/20 bg-[#F3ECE0] p-1 text-[#241711]'
                        : ''
                    }`}
                  >
                    <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.1 : 1.75} />
                  </span>

                  <span className="relative z-10 hidden text-[14px] tracking-[0.01em] xl:inline">
                    {item.label}
                  </span>

                  {item.id === 'saved' && savedCount > 0 && (
                    <span
                      className={`relative z-10 ml-auto hidden rounded-full px-2 py-0.5 text-[11px] font-semibold xl:inline-flex ${
                        isActive
                          ? 'bg-[#C18A50] text-[#171411]'
                          : 'bg-[#DCCBB3]/70 text-[#38251D]'
                      }`}
                    >
                      {savedCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Editorial Card (Desktop XL only) */}
        <div className="hidden xl:block">
          <div className="overflow-hidden rounded-2xl border border-[#DCCBB3] bg-[#F3ECE0]/90 p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[0.18em] text-[#38251D]/70 uppercase">
                Edit 04
              </span>
              <span
                className="cheetah-accent-surface h-3 w-7 rounded-full border border-[#241711]/25"
                aria-hidden="true"
              />
            </div>
            <p className="font-editorial text-[17px] leading-snug text-[#171411]">
              Wild Neutrals &amp; Warm Monoliths
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#38251D]/70">
              Curated moodboards in caramel, espresso &amp; travertine.
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Floating Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed right-3 bottom-3 left-3 z-40 flex items-center justify-around rounded-2xl border border-[#DCCBB3] bg-[#F8F3EA]/95 px-2 py-2 shadow-[0_12px_32px_rgba(36,23,17,0.16)] backdrop-blur-md md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          const isCreate = item.id === 'create';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleClick(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center rounded-xl px-3.5 py-2 transition-all active:scale-95 ${
                isActive
                  ? 'bg-[#241711] text-[#F8F3EA]'
                  : isCreate
                    ? 'bg-[#C18A50]/20 text-[#241711]'
                    : 'text-[#38251D]/75'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.1 : 1.8} />
              {item.id === 'saved' && savedCount > 0 && (
                <span className="absolute top-1 right-1.5 h-2 w-2 rounded-full bg-[#C18A50]" />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
};
