import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Bookmark,
  CheckCheck,
  ChevronDown,
  Plus,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { NavSection, NotificationItem } from '../types';
import { CheetahSpotEmblem } from './CheetahMotif';

interface TopNavProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onOpenCreate: () => void;
  onSelectNav: (nav: NavSection) => void;
  savedCount: number;
}

export const TopNav: React.FC<TopNavProps> = ({
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  onOpenCreate,
  onSelectNav,
  savedCount,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setShowNotifications(false);
        setShowProfileMenu(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCCBB3]/60 bg-[#F8F3EA]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1640px] items-center gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Mobile Brand Logo */}
        <button
          type="button"
          onClick={() => onSelectNav('home')}
          className="flex shrink-0 items-center gap-2 md:hidden"
          aria-label="CHEETAH Home"
        >
          <CheetahSpotEmblem size={32} />
        </button>

        {/* Large Interactive Search Bar */}
        <motion.div
          animate={{
            scale: isSearchFocused ? 1.005 : 1,
          }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className={`relative flex flex-1 items-center rounded-full border bg-[#F3ECE0]/75 transition-all duration-200 ${
            isSearchFocused
              ? 'border-[#38251D] bg-[#FFFDF9] shadow-[0_8px_24px_rgba(36,23,17,0.08)]'
              : 'border-[#DCCBB3] hover:border-[#C18A50]/70 hover:bg-[#F3ECE0]'
          }`}
        >
          <Search
            className={`ml-3 h-[17px] w-[17px] shrink-0 transition-colors duration-200 sm:ml-4 sm:h-[18px] sm:w-[18px] ${
              isSearchFocused ? 'text-[#241711]' : 'text-[#38251D]/55'
            }`}
            strokeWidth={1.9}
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            placeholder="Find your next obsession..."
            aria-label="Search visual inspirations"
            className="w-full bg-transparent px-2.5 py-2.5 text-[13px] font-medium text-[#171411] placeholder:text-[#38251D]/50 focus:outline-none sm:px-3.5 sm:py-3 sm:text-[14px]"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="mr-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#DCCBB3]/70 text-[#241711] transition-colors hover:bg-[#38251D] hover:text-[#F8F3EA]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span className="mr-4 hidden rounded-md border border-[#DCCBB3] bg-[#F8F3EA] px-1.5 py-0.5 text-[10px] font-semibold text-[#38251D]/55 sm:inline-block">
              /
            </span>
          )}
        </motion.div>

        {/* Quick Create CTA on larger screens */}
        <button
          type="button"
          onClick={onOpenCreate}
          className="hidden items-center gap-1.5 rounded-full border border-[#38251D]/15 bg-[#F3ECE0] px-3.5 py-2.5 text-[13px] font-semibold text-[#241711] transition-all hover:border-[#38251D]/35 hover:bg-[#EFE4D4] active:scale-95 lg:inline-flex"
        >
          <Plus className="h-4 w-4 text-[#C18A50]" strokeWidth={2.2} />
          <span>Pin</span>
        </button>

        {/* Notifications Button & Popover */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => {
              setShowNotifications((prev) => !prev);
              setShowProfileMenu(false);
            }}
            aria-label="Notifications"
            aria-expanded={showNotifications}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-all active:scale-95 sm:h-11 sm:w-11 ${
              showNotifications
                ? 'border-[#241711] bg-[#241711] text-[#F8F3EA]'
                : 'border-[#DCCBB3] bg-[#F3ECE0]/75 text-[#38251D] hover:border-[#C18A50] hover:bg-[#EFE4D4]'
            }`}
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.85} />
            {unreadCount > 0 && (
              <span className="absolute top-2.5 right-2.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C18A50] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C18A50]" />
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="absolute right-0 mt-2.5 w-[310px] origin-top-right overflow-hidden rounded-2xl border border-[#DCCBB3] bg-[#F8F3EA] shadow-[0_18px_48px_rgba(23,20,17,0.16)] sm:w-[350px]"
              >
                <div className="flex items-center justify-between border-b border-[#DCCBB3]/70 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="font-editorial text-xl text-[#171411]">Activity</span>
                    {unreadCount > 0 && (
                      <span className="rounded-full bg-[#241711] px-2 py-0.5 text-[10px] font-semibold text-[#F8F3EA]">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#38251D]/70 transition-colors hover:text-[#171411]"
                  >
                    <CheckCheck className="h-3.5 w-3.5 text-[#C18A50]" />
                    Mark read
                  </button>
                </div>

                <div className="divide-y divide-[#DCCBB3]/45">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[#F3ECE0] ${
                        item.unread ? 'bg-[#C18A50]/[0.07]' : ''
                      }`}
                    >
                      <img
                        src={item.thumbnailUrl}
                        alt=""
                        className="h-11 w-11 shrink-0 rounded-xl border border-[#DCCBB3] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-[13px] font-semibold text-[#171411]">
                            {item.title}
                          </p>
                          <span className="shrink-0 text-[11px] text-[#38251D]/55">
                            {item.time}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-[#38251D]/75">
                          {item.detail}
                        </p>
                      </div>
                      {item.unread && (
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#C18A50]" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Avatar & Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu((prev) => !prev);
              setShowNotifications(false);
            }}
            aria-label="Profile menu"
            aria-expanded={showProfileMenu}
            className="group flex items-center gap-2 rounded-full border border-[#DCCBB3] bg-[#F3ECE0]/75 p-1 pr-2.5 transition-all hover:border-[#C18A50] hover:bg-[#EFE4D4] active:scale-95"
          >
            <div className="relative h-8 w-8 overflow-hidden rounded-full border border-[#38251D]/20 bg-[#38251D] sm:h-9 sm:w-9">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                alt="Elena Solis"
                className="h-full w-full object-cover"
              />
            </div>
            <ChevronDown
              className={`hidden h-3.5 w-3.5 text-[#38251D]/70 transition-transform duration-200 sm:block ${
                showProfileMenu ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {showProfileMenu && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="absolute right-0 mt-2.5 w-64 origin-top-right overflow-hidden rounded-2xl border border-[#DCCBB3] bg-[#F8F3EA] p-2 shadow-[0_18px_48px_rgba(23,20,17,0.16)]"
              >
                <div className="mb-1.5 flex items-center gap-3 rounded-xl bg-[#F3ECE0] p-2.5">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                    alt="Elena Solis"
                    className="h-10 w-10 rounded-full border border-[#C18A50]/50 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-[#171411]">
                      Elena Solis
                    </p>
                    <p className="truncate text-[11px] text-[#38251D]/65">@elena.archive</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectNav('profile');
                    setShowProfileMenu(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium text-[#241711] transition-colors hover:bg-[#EFE6D8]"
                >
                  <User className="h-4 w-4 text-[#38251D]/70" />
                  <span>Curator Profile</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectNav('saved');
                    setShowProfileMenu(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] font-medium text-[#241711] transition-colors hover:bg-[#EFE6D8]"
                >
                  <span className="flex items-center gap-2.5">
                    <Bookmark className="h-4 w-4 text-[#38251D]/70" />
                    <span>Saved Obsessions</span>
                  </span>
                  <span className="rounded-full bg-[#241711] px-2 py-0.5 text-[10px] font-semibold text-[#F8F3EA]">
                    {savedCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onOpenCreate();
                    setShowProfileMenu(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium text-[#241711] transition-colors hover:bg-[#EFE6D8]"
                >
                  <Plus className="h-4 w-4 text-[#C18A50]" />
                  <span>Create New Pin</span>
                </button>

                <div className="my-1.5 h-px bg-[#DCCBB3]/70" />

                <div className="flex items-center justify-between rounded-xl px-3 py-2 text-[11px] text-[#38251D]/70">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[#C18A50]" />
                    <span>Cheetah Taste Profile</span>
                  </span>
                  <span className="font-semibold text-[#38251D]">98%</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
