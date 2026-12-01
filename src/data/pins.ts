import { CategoryName, NotificationItem, PinItem } from '../types';

export const CATEGORIES: CategoryName[] = [
  'For You',
  'Fashion',
  'Architecture',
  'Interior Design',
  'Photography',
  'Art',
  'Streetwear',
  'Lifestyle',
  'Wallpapers',
  'Inspiration',
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Milan Atelier saved your pin',
    detail: 'Added "Silk Trench & Espresso Leather" to AW26 Silhouettes',
    time: '4m',
    unread: true,
    thumbnailUrl:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'n2',
    title: 'New in Brutalist Living',
    detail: '14 warm travertine & walnut interior studies just dropped',
    time: '38m',
    unread: true,
    thumbnailUrl:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'n3',
    title: 'Curated by CHEETAH Edit',
    detail: 'Your board "Caramel & Concrete" was featured in Weekly Obsessions',
    time: '3h',
    unread: false,
    thumbnailUrl:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=200&q=80',
  },
];

export const INITIAL_PINS: PinItem[] = [
  {
    id: 'pin-1',
    title: 'Amber Silk & Tailored Silhouette',
    caption: 'Warm golden-hour editorial study in sculptural wool and espresso silk.',
    category: 'Fashion',
    subcategories: ['Editorial', 'Luxury', 'Tailoring'],
    imageUrl:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#C18A50',
    aspectRatio: '3 / 4.4',
    heightWeight: 1.46,
    creator: {
      name: 'Camille Laurent',
      handle: '@camille.atelier',
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 1840,
    board: 'AW26 Runways',
    variant: 'editorial',
    featuredTag: 'Editor’s Pick',
  },
  {
    id: 'pin-2',
    title: 'Travertine Courtyard & Sunlit Arch',
    caption: 'Monolithic limestone geometry softened by late-afternoon Mediterranean light.',
    category: 'Architecture',
    subcategories: ['Brutalist', 'Travertine', 'Minimal'],
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#DCCBB3',
    aspectRatio: '4 / 5',
    heightWeight: 1.25,
    creator: {
      name: 'Studio Solari',
      handle: '@studiosolari',
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 2410,
    board: 'Warm Monoliths',
    variant: 'clean',
  },
  {
    id: 'pin-3',
    title: 'Vintage 911 Targa at Dusk',
    caption: 'Classic air-cooled lines parked against raw desert sandstone.',
    category: 'Inspiration',
    subcategories: ['Automotive', 'Cars', 'Classic'],
    imageUrl:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#38251D',
    aspectRatio: '3 / 3.8',
    heightWeight: 1.27,
    creator: {
      name: 'Apex Archive',
      handle: '@apexarchive',
      avatarUrl:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 3190,
    board: 'Grand Tourer',
    variant: 'minimal-meta',
  },
  {
    id: 'pin-4',
    title: 'Sculptural Bouclé & Smoked Oak',
    caption: 'Low-slung caramel lounge chair paired with raw linen drapery.',
    category: 'Interior Design',
    subcategories: ['Living Room', 'Furniture', 'Warm Minimal'],
    imageUrl:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#C9B39B',
    aspectRatio: '2 / 3',
    heightWeight: 1.5,
    creator: {
      name: 'Nora Vester',
      handle: '@noravester',
      avatarUrl:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 1520,
    board: 'Tactile Spaces',
    variant: 'editorial',
  },
  {
    id: 'pin-5',
    title: 'Tokyo Concrete Street Look',
    caption: 'Oversized trench, washed denim, and tonal espresso layers in Shibuya.',
    category: 'Streetwear',
    subcategories: ['Street Style', 'Outerwear', 'Layers'],
    imageUrl:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#B89B7A',
    aspectRatio: '2 / 3.1',
    heightWeight: 1.55,
    creator: {
      name: 'Kenji Sato',
      handle: '@kenji.fits',
      avatarUrl:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 2890,
    board: 'Off-Duty Uniform',
    variant: 'spotlight',
    featuredTag: 'Trending Now',
  },
  {
    id: 'pin-6',
    title: 'Shadow Play on Plaster Wall',
    caption: 'Quiet geometric shadow cast across warm lime-wash plaster at 4 PM.',
    category: 'Photography',
    subcategories: ['Minimalist', 'Shadows', 'Light'],
    imageUrl:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#D6C4AD',
    aspectRatio: '1 / 1.1',
    heightWeight: 1.1,
    creator: {
      name: 'Elena Vance',
      handle: '@elenavance',
      avatarUrl:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 980,
    board: 'Quiet Frames',
    variant: 'clean',
  },
  {
    id: 'pin-7',
    title: 'Ochre Abstract Impasto Study',
    caption: 'Heavy-bodied umber and raw sienna canvas texture from the Lisbon residency.',
    category: 'Art',
    subcategories: ['Abstract', 'Texture', 'Gallery'],
    imageUrl:
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#9E6E42',
    aspectRatio: '3 / 4',
    heightWeight: 1.33,
    creator: {
      name: 'Mateo Silva',
      handle: '@mateo.studio',
      avatarUrl:
        'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 1640,
    board: 'Pigment & Form',
    variant: 'editorial',
  },
  {
    id: 'pin-8',
    title: 'Morning Espresso & Film Roll',
    caption: '35mm Kodak Portra, ceramic demitasse, and linen journal in Rome.',
    category: 'Lifestyle',
    subcategories: ['Coffee', 'Rituals', 'Analog'],
    imageUrl:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#4A3124',
    aspectRatio: '4 / 3.4',
    heightWeight: 0.85,
    creator: {
      name: 'Aria Conti',
      handle: '@ariaconti',
      avatarUrl:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 2110,
    board: 'Slow Mornings',
    variant: 'minimal-meta',
  },
  {
    id: 'pin-9',
    title: 'Dune Ridges at First Light',
    caption: 'Sinuous Sahara sand gradients — high-res vertical mobile & desktop study.',
    category: 'Wallpapers',
    subcategories: ['Desert', 'Minimal', 'Gradient'],
    imageUrl:
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#C89258',
    aspectRatio: '9 / 15',
    heightWeight: 1.66,
    creator: {
      name: 'Nomad Lens',
      handle: '@nomadlens',
      avatarUrl:
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 4120,
    board: 'Warm Wallpapers',
    variant: 'clean',
  },
  {
    id: 'pin-10',
    title: 'Leather Trench & Tortoiseshell',
    caption: 'Parisian boulevard styling with espresso calfskin and gold hardware.',
    category: 'Fashion',
    subcategories: ['Luxury', 'Paris', 'Accessories'],
    imageUrl:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#5B3E2D',
    aspectRatio: '3 / 4.2',
    heightWeight: 1.4,
    creator: {
      name: 'Maison Verve',
      handle: '@maisonverve',
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 2740,
    board: 'Paris Edit',
    variant: 'editorial',
  },
  {
    id: 'pin-11',
    title: 'Amalfi Cliffside Terrace',
    caption: 'Sun-bleached stone steps overlooking deep Tyrrhenian blue.',
    category: 'Lifestyle',
    subcategories: ['Travel', 'Italy', 'Summer'],
    imageUrl:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#BFA588',
    aspectRatio: '2 / 3',
    heightWeight: 1.5,
    creator: {
      name: 'Luca Rossi',
      handle: '@lucarossi',
      avatarUrl:
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 3340,
    board: 'Coastal Archive',
    variant: 'minimal-meta',
  },
  {
    id: 'pin-12',
    title: 'Cantilevered Concrete Pavilion',
    caption: 'Museum courtyard framing sky and shadow with razor-sharp brutalist lines.',
    category: 'Architecture',
    subcategories: ['Concrete', 'Museum', 'Modern'],
    imageUrl:
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#8B7D70',
    aspectRatio: '4 / 5.2',
    heightWeight: 1.3,
    creator: {
      name: 'Form & Void',
      handle: '@formandvoid',
      avatarUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 1920,
    board: 'Architectural Digest',
    variant: 'clean',
  },
  {
    id: 'pin-13',
    title: 'Caramel Suede Sneakers & Cargo',
    caption: 'Heavyweight boxy tee paired with earth-tone technical trousers.',
    category: 'Streetwear',
    subcategories: ['Sneakers', 'Fit Check', 'Earth Tones'],
    imageUrl:
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#6D523D',
    aspectRatio: '3 / 4',
    heightWeight: 1.33,
    creator: {
      name: 'Devon Cole',
      handle: '@devoncole',
      avatarUrl:
        'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 1475,
    board: 'Tonal Rotation',
    variant: 'editorial',
  },
  {
    id: 'pin-14',
    title: 'Warm Walnut Kitchen Island',
    caption: 'Honed marble veining meets bespoke fluted oak cabinetry.',
    category: 'Interior Design',
    subcategories: ['Kitchen', 'Marble', 'Bespoke'],
    imageUrl:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#CBB8A0',
    aspectRatio: '4 / 3.2',
    heightWeight: 0.8,
    creator: {
      name: 'Atelier Nord',
      handle: '@ateliernord',
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 2630,
    board: 'Dream Kitchens',
    variant: 'minimal-meta',
  },
  {
    id: 'pin-15',
    title: 'Ferrari Daytona Silhouette',
    caption: 'Deep espresso metallic finish under soft studio overhead diffusers.',
    category: 'Inspiration',
    subcategories: ['Automotive', 'Supercar', 'Design'],
    imageUrl:
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#241711',
    aspectRatio: '3 / 4',
    heightWeight: 1.33,
    creator: {
      name: 'Corsa Studio',
      handle: '@corsastudio',
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 3580,
    board: 'Sculpted Metal',
    variant: 'spotlight',
    featuredTag: 'Cheetah Archive',
  },
  {
    id: 'pin-16',
    title: 'Ceramic Vessel Still Life',
    caption: 'Raw stoneware curves photographed in directional morning light.',
    category: 'Photography',
    subcategories: ['Still Life', 'Ceramics', 'Minimal'],
    imageUrl:
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#D4C2AA',
    aspectRatio: '4 / 5.4',
    heightWeight: 1.35,
    creator: {
      name: 'Hana Mori',
      handle: '@hanamori',
      avatarUrl:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 1290,
    board: 'Earth & Clay',
    variant: 'clean',
  },
  {
    id: 'pin-17',
    title: 'Bauhaus Poster Composition',
    caption: 'Warm terracotta, charcoal ink, and Swiss typographic balance.',
    category: 'Art',
    subcategories: ['Graphic Design', 'Poster', 'Typography'],
    imageUrl:
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#A87649',
    aspectRatio: '3 / 4.3',
    heightWeight: 1.43,
    creator: {
      name: 'Klara Studio',
      handle: '@klarastudio',
      avatarUrl:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 2050,
    board: 'Print Archive',
    variant: 'editorial',
  },
  {
    id: 'pin-18',
    title: 'Silk Headscarf & Golden Hour',
    caption: 'Editorial close-up capturing warm bronze skin and archival silk print.',
    category: 'Fashion',
    subcategories: ['Beauty', 'Portrait', 'Editorial'],
    imageUrl:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#8F5B34',
    aspectRatio: '2 / 3.1',
    heightWeight: 1.55,
    creator: {
      name: 'Zara Vance',
      handle: '@zaravance',
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 2980,
    board: 'Golden Muse',
    variant: 'clean',
  },
  {
    id: 'pin-19',
    title: 'Liquid Amber Abstract Texture',
    caption: 'Macro organic fluid study in espresso and burnished caramel.',
    category: 'Wallpapers',
    subcategories: ['Abstract', 'Dark', 'Lockscreen'],
    imageUrl:
      'https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#5B3A24',
    aspectRatio: '9 / 14',
    heightWeight: 1.55,
    creator: {
      name: 'Chroma Lab',
      handle: '@chromalab',
      avatarUrl:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 1870,
    board: 'Desktop & Mobile',
    variant: 'minimal-meta',
  },
  {
    id: 'pin-20',
    title: 'Kyoto Moss & Cedar Pavilion',
    caption: 'Timber joinery framed by quiet rain-kissed garden stones.',
    category: 'Lifestyle',
    subcategories: ['Travel', 'Japan', 'Calm'],
    imageUrl:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#544636',
    aspectRatio: '4 / 5',
    heightWeight: 1.25,
    creator: {
      name: 'Sora Takahashi',
      handle: '@soratakahashi',
      avatarUrl:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 3890,
    board: 'Kyoto Notes',
    variant: 'editorial',
  },
  {
    id: 'pin-21',
    title: 'Brushed Steel Spiral Staircase',
    caption: 'Upward perspective of a sculptural helix bathed in skylight.',
    category: 'Architecture',
    subcategories: ['Stairs', 'Geometry', 'Minimal'],
    imageUrl:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#9E8E7E',
    aspectRatio: '1 / 1',
    heightWeight: 1.0,
    creator: {
      name: 'Mono Arch',
      handle: '@monoarch',
      avatarUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 1410,
    board: 'Spatial Lines',
    variant: 'clean',
  },
  {
    id: 'pin-22',
    title: 'Sunken Conversation Pit',
    caption: '70s-inspired cognac velvet sectional wrapped around travertine hearth.',
    category: 'Interior Design',
    subcategories: ['Midcentury', 'Velvet', 'Warm'],
    imageUrl:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#B88450',
    aspectRatio: '3 / 4',
    heightWeight: 1.33,
    creator: {
      name: 'Casa Terracotta',
      handle: '@casaterracotta',
      avatarUrl:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 4410,
    board: 'Conversation Pits',
    variant: 'spotlight',
    featuredTag: 'Most Saved',
  },
  {
    id: 'pin-23',
    title: 'Oversized Blazer & Loafers',
    caption: 'Sharp monochrome tailoring contrasted with warm camel leather tote.',
    category: 'Streetwear',
    subcategories: ['Blazer', 'Minimalist', 'City'],
    imageUrl:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#38251D',
    aspectRatio: '2 / 3',
    heightWeight: 1.5,
    creator: {
      name: 'Mina Park',
      handle: '@minapark',
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 2290,
    board: 'Seoul Street',
    variant: 'editorial',
  },
  {
    id: 'pin-24',
    title: 'Desert Horizon Minimalist Frame',
    caption: 'Muted beige sky meeting sunlit sand ridges in unbroken calm.',
    category: 'Photography',
    subcategories: ['Landscape', 'Analog', 'Calm'],
    imageUrl:
      'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=900&q=85',
    fallbackColor: '#D6B892',
    aspectRatio: '4 / 3.5',
    heightWeight: 0.88,
    creator: {
      name: 'Jonas Lind',
      handle: '@jonaslind',
      avatarUrl:
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80',
    },
    savesCount: 1760,
    board: 'Horizon Studies',
    variant: 'minimal-meta',
  },
];
