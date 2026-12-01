export type NavSection = 'home' | 'explore' | 'create' | 'saved' | 'profile';

export type CategoryName =
  | 'For You'
  | 'Fashion'
  | 'Architecture'
  | 'Interior Design'
  | 'Photography'
  | 'Art'
  | 'Streetwear'
  | 'Lifestyle'
  | 'Wallpapers'
  | 'Inspiration';

export type CardVariant = 'editorial' | 'clean' | 'minimal-meta' | 'spotlight';

export interface PinItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<CategoryName, 'For You'>;
  subcategories?: string[];
  imageUrl: string;
  fallbackColor: string;
  aspectRatio: string; // e.g. "3 / 4", "2 / 3", "4 / 5", "1 / 1", "9 / 14", "4 / 3"
  heightWeight: number; // relative height unit (width=1) for balanced masonry distribution
  creator: {
    name: string;
    handle: string;
    avatarUrl: string;
  };
  savesCount: number;
  board: string;
  variant: CardVariant;
  featuredTag?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
  thumbnailUrl: string;
}
