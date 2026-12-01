import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { CATEGORIES, INITIAL_NOTIFICATIONS, INITIAL_PINS } from './data/pins';
import { CategoryName, NavSection, NotificationItem, PinItem } from './types';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { CategoryBar } from './components/CategoryBar';
import { HeroEditorial } from './components/HeroEditorial';
import { MasonryFeed } from './components/MasonryFeed';
import { CreatePinModal } from './components/CreatePinModal';
import { PinDetailModal } from './components/PinDetailModal';

export function App() {
  const [pins, setPins] = useState<PinItem[]>(INITIAL_PINS);
  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryName>('For You');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(['pin-1', 'pin-5', 'pin-22'])
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedPin, setSelectedPin] = useState<PinItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        triggerToast('Removed from Vault');
      } else {
        next.add(id);
        triggerToast('Saved to Vault');
      }
      return next;
    });
  };

  const handleCreatePin = (newPin: PinItem) => {
    setPins((prev) => [newPin, ...prev]);
    setSavedIds((prev) => new Set(prev).add(newPin.id));
    setActiveNav('home');
    setActiveCategory('For You');
    setSearchQuery('');
    triggerToast(`Pinned "${newPin.title}"`);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleResetFilters = () => {
    setActiveCategory('For You');
    setSearchQuery('');
    setActiveNav('home');
  };

  const visiblePins = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let list = pins.filter((pin) => {
      if (activeNav === 'saved' && !savedIds.has(pin.id)) {
        return false;
      }
      if (activeNav === 'profile' && !savedIds.has(pin.id) && pin.creator.handle !== '@elena.archive') {
        return false;
      }
      if (activeCategory !== 'For You' && pin.category !== activeCategory) {
        return false;
      }
      if (query) {
        const haystack = [
          pin.title,
          pin.caption,
          pin.category,
          pin.board,
          pin.creator.name,
          pin.creator.handle,
          ...(pin.subcategories ?? []),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });

    if (activeNav === 'explore') {
      list = [...list].sort((a, b) => b.savesCount - a.savesCount);
    }

    return list;
  }, [pins, activeNav, activeCategory, searchQuery, savedIds]);

  return (
    <div className="min-h-screen bg-[#F8F3EA] text-[#171411]">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={(nav) => {
          setActiveNav(nav);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCreate={() => setIsCreateOpen(true)}
        savedCount={savedIds.size}
      />

      {/* Main Content Shell */}
      <div className="min-h-screen md:pl-[80px] xl:pl-[224px]">
        <TopNav
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onOpenCreate={() => setIsCreateOpen(true)}
          onSelectNav={setActiveNav}
          savedCount={savedIds.size}
        />

        <CategoryBar
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            if (activeNav === 'saved' || activeNav === 'profile') {
              setActiveNav('home');
            }
          }}
        />

        <main>
          <HeroEditorial
            activeCategory={activeCategory}
            activeNav={activeNav}
            visibleCount={visiblePins.length}
            savedCount={savedIds.size}
            onToggleSavedView={() =>
              setActiveNav((prev) => (prev === 'saved' ? 'home' : 'saved'))
            }
          />

          <MasonryFeed
            pins={visiblePins}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenPin={setSelectedPin}
            onResetFilters={handleResetFilters}
          />
        </main>
      </div>

      {/* Create Pin Modal */}
      <CreatePinModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreatePin={handleCreatePin}
      />

      {/* Pin Detail Lightbox */}
      <PinDetailModal
        pin={selectedPin}
        isSaved={selectedPin ? savedIds.has(selectedPin.id) : false}
        onClose={() => setSelectedPin(null)}
        onToggleSave={handleToggleSave}
      />

      {/* Subtle Editorial Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed right-5 bottom-20 z-50 flex items-center gap-2 rounded-full border border-[#C18A50]/40 bg-[#241711] px-4 py-2.5 text-[12.5px] font-medium text-[#F8F3EA] shadow-[0_12px_32px_rgba(23,20,17,0.28)] md:bottom-6"
          >
            <CheckCircle2 className="h-4 w-4 text-[#C18A50]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
