import type { OpeningHourDay } from '../utils/hours';

export const RESTAURANT_INFO = {
  name: 'Olive Garden Restaurant',
  shortName: 'Olive Garden',
  phoneDisplay: '+91 7872216829',
  phoneDigits: '917872216829',
  phoneHref: 'tel:+917872216829',
  email: 'azizk13tarbo@gmail.com',
  whatsappHref: 'https://wa.me/917872216829',
  logoUrl: '/assets/olive/logo.png',
  heroImageUrl: '/assets/aistudio/IMG_20261128_055943_edca1344.png',
  defaultLocationLabel:
    'Call or WhatsApp +91 7872216829 for direct landmark directions (full street address configurable via Admin Dashboard).',
  defaultMapQuery: 'Olive Garden Restaurant, India',
};

export type AnnouncementType = 'event' | 'holiday' | 'offer' | 'closure' | 'notice';

export interface RestaurantSettings {
  restaurantName: string;
  phoneDisplay: string;
  phoneDigits: string;
  addressLabel: string;
  mapDestination: string;
  googleReviewUrl: string;
  googlePlaceId: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  whatsappUrl: string;
  announcementActive: boolean;
  announcementType: AnnouncementType;
  announcementText: string;
  announcementLinkText: string;
  announcementLinkHref: string;
  hoursConfigured: boolean;
  openingHours: OpeningHourDay[];
}

export const INITIAL_OPENING_HOURS: OpeningHourDay[] = [
  { day: 'Monday', isOpen: true, openTime: '11:00', closeTime: '22:30', note: 'Lunch & Dinner' },
  { day: 'Tuesday', isOpen: true, openTime: '11:00', closeTime: '22:30', note: 'Lunch & Dinner' },
  { day: 'Wednesday', isOpen: true, openTime: '11:00', closeTime: '22:30', note: 'Lunch & Dinner' },
  { day: 'Thursday', isOpen: true, openTime: '11:00', closeTime: '22:30', note: 'Lunch & Dinner' },
  { day: 'Friday', isOpen: true, openTime: '11:00', closeTime: '23:00', note: 'Extended Evening Service' },
  { day: 'Saturday', isOpen: true, openTime: '11:00', closeTime: '23:00', note: 'Family Weekend Dining' },
  { day: 'Sunday', isOpen: true, openTime: '11:00', closeTime: '23:00', note: 'Family Weekend Dining' },
];

export const INITIAL_SETTINGS: RestaurantSettings = {
  restaurantName: RESTAURANT_INFO.name,
  phoneDisplay: RESTAURANT_INFO.phoneDisplay,
  phoneDigits: RESTAURANT_INFO.phoneDigits,
  addressLabel: RESTAURANT_INFO.defaultLocationLabel,
  mapDestination: RESTAURANT_INFO.defaultMapQuery,
  googleReviewUrl: '',
  googlePlaceId: '',
  instagramUrl: '',
  facebookUrl: '',
  youtubeUrl: '',
  whatsappUrl: RESTAURANT_INFO.whatsappHref,
  announcementActive: false,
  announcementType: 'notice',
  announcementText:
    'Welcome to Olive Garden Restaurant — Reserve your table directly via WhatsApp (+91 7872216829).',
  announcementLinkText: 'Book a Table',
  announcementLinkHref: '#reservations',
  hoursConfigured: false,
  openingHours: INITIAL_OPENING_HOURS,
};

export interface MenuCategoryRecord {
  id: string;
  label: string;
  intro: string;
  imageUrl: string;
  secondaryImageUrl: string;
  imageAlt: string;
  sortOrder: number;
}

export interface MenuDishRecord {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  priceLabel: string;
  numericPrice: number;
  portionNote: string;
  imageUrl: string;
  available: boolean;
  isVegetarian: boolean;
  isFeatured: boolean;
  isDemo: boolean;
  sortOrder: number;
}

export type DishHighlightCollection =
  | 'chef-special'
  | 'best-seller'
  | 'todays-special';

export const DISH_SHOWCASE_META: Record<
  string,
  { collection: DishHighlightCollection; offerBadge?: string }
> = {
  'in-1': { collection: 'chef-special', offerBadge: "Chef's Signature" },
  'mc-1': { collection: 'chef-special', offerBadge: "Chef's Special" },
  'st-1': { collection: 'best-seller', offerBadge: 'Best Seller' },
  'ch-1': { collection: 'best-seller', offerBadge: 'Guest Favorite' },
  'mc-2': { collection: 'best-seller', offerBadge: 'Most Ordered' },
  'ds-1': { collection: 'todays-special', offerBadge: "Today's Special" },
  'bv-1': { collection: 'todays-special', offerBadge: 'Fresh Pour' },
};

export const INITIAL_MENU_CATEGORIES: MenuCategoryRecord[] = [
  {
    id: 'starters',
    label: 'Starters',
    intro:
      'Crisp, freshly plated appetizers and grilled favorites prepared to order for sharing around the table.',
    imageUrl: '/assets/olive/food-starters.jpg?v=hd2',
    secondaryImageUrl: '',
    imageAlt: 'Freshly prepared starter platter served at Olive Garden Restaurant',
    sortOrder: 1,
  },
  {
    id: 'main-course',
    label: 'Main Course',
    intro:
      'Slow-simmered curries, rich handi gravies, and freshly baked tandoor breads crafted for hearty family dining.',
    imageUrl: '/assets/olive/food-main-course.jpg?v=hd2',
    secondaryImageUrl: '/assets/olive/food-paneer-roti.jpg?v=hd2',
    imageAlt: 'Rich main course curry served warm at Olive Garden Restaurant',
    sortOrder: 2,
  },
  {
    id: 'indian',
    label: 'Indian Food',
    intro:
      'Aromatic slow-cooked rice specialties, traditional regional platters, and classic accompaniments rooted in Indian hospitality.',
    imageUrl: '/assets/olive/food-indian-biryani.jpg?v=hd2',
    secondaryImageUrl: '',
    imageAlt: 'Traditional Indian biryani and accompaniments served at Olive Garden Restaurant',
    sortOrder: 3,
  },
  {
    id: 'chinese',
    label: 'Chinese Food',
    intro:
      'Savory wok-tossed Indo-Chinese classics, crisp bell peppers, and bold house sauces served piping hot.',
    imageUrl: '/assets/olive/food-chinese.jpg?v=hd2',
    secondaryImageUrl: '',
    imageAlt: 'Wok-tossed Chinese food served at Olive Garden Restaurant',
    sortOrder: 4,
  },
  {
    id: 'desserts',
    label: 'Desserts',
    intro:
      'Warm traditional Indian sweets finished with saffron, cardamom, and crushed pistachios for a memorable finale.',
    imageUrl: '/assets/olive/food-desserts.jpg?v=hd2',
    secondaryImageUrl: '',
    imageAlt: 'Warm saffron gulab jamun garnished with pistachios at Olive Garden Restaurant',
    sortOrder: 5,
  },
  {
    id: 'beverages',
    label: 'Beverages',
    intro:
      'Chilled creamy dairy drinks garnished with nuts alongside refreshing house coolers crafted to pair with every course.',
    imageUrl: '/assets/olive/food-beverages.jpg?v=hd2',
    secondaryImageUrl: '',
    imageAlt: 'Chilled creamy beverage garnished with nuts served at Olive Garden Restaurant',
    sortOrder: 6,
  },
];

export const INITIAL_MENU_ITEMS: MenuDishRecord[] = [
  // Starters
  {
    id: 'st-1',
    categoryId: 'starters',
    name: 'Crispy Garden Starter & Tandoor Platter',
    description:
      'Golden-crisp house kababs, chargrilled paneer tikka, and seasonal fritters served hot with fresh mint chutney and spiced onions.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Best Seller · Serves 2–3',
    imageUrl: '/assets/olive/food-starters.jpg?v=hd2',
    available: true,
    isVegetarian: true,
    isFeatured: true,
    isDemo: false,
    sortOrder: 1,
  },
  // Main Course
  {
    id: 'mc-1',
    categoryId: 'main-course',
    name: "Chef's Royal Handi Curry",
    description:
      'Slow-simmered aromatic gravy layered with roasted whole spices, fresh coriander, ginger juliennes, and a velvety finish.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: "Chef's Special · Family Portion",
    imageUrl: '/assets/olive/food-main-course.jpg?v=hd2',
    available: true,
    isVegetarian: false,
    isFeatured: true,
    isDemo: false,
    sortOrder: 2,
  },
  {
    id: 'mc-2',
    categoryId: 'main-course',
    name: 'Signature Paneer Curry & Tandoor Roti',
    description:
      'Golden seared cottage cheese simmered in a rich tomato-cashew masala, paired with warm blistered buttered tandoor naan and roti.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Most Ordered · Vegetarian Favorite',
    imageUrl: '/assets/olive/food-paneer-roti.jpg?v=hd2',
    available: true,
    isVegetarian: true,
    isFeatured: true,
    isDemo: false,
    sortOrder: 3,
  },
  // Indian Food
  {
    id: 'in-1',
    categoryId: 'indian',
    name: 'Aromatic Dum Biryani',
    description:
      'Long-grain saffron basmati rice slow-cooked in a sealed clay handi with fragrant spices, caramelized onions, and chilled cucumber raita.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: "Chef's Signature · Slow Cooked",
    imageUrl: '/assets/olive/food-indian-biryani.jpg?v=hd2',
    available: true,
    isVegetarian: false,
    isFeatured: true,
    isDemo: false,
    sortOrder: 4,
  },
  // Chinese Food
  {
    id: 'ch-1',
    categoryId: 'chinese',
    name: 'Wok-Tossed Chilli & Manchurian',
    description:
      'High-flame wok specialty tossed with crisp bell peppers, spring onions, toasted sesame, and glossy house Indo-Chinese sauce.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Guest Favorite · Wok Fired',
    imageUrl: '/assets/olive/food-chinese.jpg?v=hd2',
    available: true,
    isVegetarian: true,
    isFeatured: true,
    isDemo: false,
    sortOrder: 5,
  },
  // Desserts
  {
    id: 'ds-1',
    categoryId: 'desserts',
    name: 'Warm Saffron Gulab Jamun',
    description:
      'Soft golden milk dumplings steeped in warm cardamom-saffron syrup and finished with slivered green pistachios.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: "Today's Special · Served Warm",
    imageUrl: '/assets/olive/food-desserts.jpg?v=hd2',
    available: true,
    isVegetarian: true,
    isFeatured: true,
    isDemo: false,
    sortOrder: 6,
  },
  // Beverages
  {
    id: 'bv-1',
    categoryId: 'beverages',
    name: 'Chilled Dry-Fruit Sweet Lassi',
    description:
      'Rich, hand-churned chilled curd beverage delicately scented with cardamom and topped with saffron, pistachios, and roasted almonds.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Fresh Pour · Served Chilled',
    imageUrl: '/assets/olive/food-beverages.jpg?v=hd2',
    available: true,
    isVegetarian: true,
    isFeatured: false,
    isDemo: false,
    sortOrder: 7,
  },
];

export type GalleryCategory = 'all' | 'food' | 'dining' | 'ambience' | 'exterior';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  sortOrder: number;
}

export const GALLERY_CATEGORY_LABELS: Record<Exclude<GalleryCategory, 'all'>, string> = {
  food: 'Food Photography',
  dining: 'Restaurant Interior',
  ambience: 'Dining Experience',
  exterior: 'Special Occasions',
};

export const INITIAL_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ext-storefront',
    src: '/assets/aistudio/IMG_20261128_055943_edca1344.png',
    alt: 'Olive Garden Restaurant exterior storefront surrounded by manicured green hedges and stone garden pathway',
    title: 'Olive Garden Storefront & Garden Arrival',
    category: 'exterior',
    categoryLabel: 'Special Occasions',
    caption:
      'Our welcoming garden lawn and stone pathway set the tone for relaxed family dinners and celebrations.',
    sortOrder: 1,
  },
  {
    id: 'food-biryani',
    src: '/assets/olive/food-indian-biryani.jpg?v=hd2',
    alt: 'Aromatic Dum Biryani served fresh at Olive Garden Restaurant',
    title: 'Aromatic Dum Biryani Presentation',
    category: 'food',
    categoryLabel: 'Food Photography',
    caption: 'Slow-cooked Indian rice specialties plated generously for family tables.',
    sortOrder: 2,
  },
  {
    id: 'int-dining',
    src: '/assets/olive/interior-main-dining.jpg',
    alt: 'Main dining hall inside Olive Garden Restaurant showing cushioned booths and front counter',
    title: 'Main Dining Hall & Reception',
    category: 'dining',
    categoryLabel: 'Restaurant Interior',
    caption: 'Spacious indoor dining room with cushioned booths and warm, attentive table service.',
    sortOrder: 3,
  },
  {
    id: 'int-ambience',
    src: '/assets/olive/interior-ambience.jpg',
    alt: 'Evening dining experience inside Olive Garden Restaurant with linear ceiling lighting and draped curtains',
    title: 'Evening Lighting & Booth Ambience',
    category: 'ambience',
    categoryLabel: 'Dining Experience',
    caption: 'Warm architectural lighting and comfortable private booths tailored for unhurried evenings.',
    sortOrder: 4,
  },
  {
    id: 'food-starters',
    src: '/assets/olive/food-starters.jpg?v=hd2',
    alt: 'Freshly plated starter platter from Olive Garden Restaurant kitchen',
    title: 'Freshly Plated Starters',
    category: 'food',
    categoryLabel: 'Food Photography',
    caption: 'Crisp, aromatic appetizers cooked fresh to order for sharing with loved ones.',
    sortOrder: 5,
  },
  {
    id: 'food-desserts',
    src: '/assets/olive/food-desserts.jpg?v=hd2',
    alt: 'Warm saffron gulab jamun garnished with pistachios in a ceramic bowl',
    title: 'Warm Saffron Gulab Jamun',
    category: 'food',
    categoryLabel: 'Food Photography',
    caption: 'Rich traditional Indian dessert served warm with pistachio and cardamom.',
    sortOrder: 6,
  },
  {
    id: 'int-seating',
    src: '/assets/olive/interior-seating.jpg',
    alt: 'Comfortable booth seating arrangements at Olive Garden Restaurant',
    title: 'Private Family Booth Seating',
    category: 'dining',
    categoryLabel: 'Restaurant Interior',
    caption: 'High-backed booth seating designed for comfort and conversation.',
    sortOrder: 7,
  },
  {
    id: 'food-chinese',
    src: '/assets/olive/food-chinese.jpg?v=hd2',
    alt: 'Savory wok-tossed Indo-Chinese dish prepared at Olive Garden Restaurant',
    title: 'Wok-Tossed Chinese Specialties',
    category: 'food',
    categoryLabel: 'Food Photography',
    caption: 'Bold Indo-Chinese flavors crafted over high flame in our kitchen.',
    sortOrder: 8,
  },
  {
    id: 'ext-garden',
    src: '/assets/olive/exterior-garden.jpg',
    alt: 'Stepping stone garden pathway leading to the front entrance of Olive Garden Restaurant',
    title: 'Garden Walkway for Gatherings',
    category: 'exterior',
    categoryLabel: 'Special Occasions',
    caption: 'Manicured greenery welcoming families, birthday parties, and evening get-togethers.',
    sortOrder: 9,
  },
  {
    id: 'int-decor',
    src: '/assets/olive/interior-decor.jpg',
    alt: 'Distinctive geometric wall panels and drapery inside Olive Garden Restaurant',
    title: 'Signature Interior Details',
    category: 'ambience',
    categoryLabel: 'Dining Experience',
    caption: 'Vibrant wall geometry and soft drapery creating a lively yet intimate atmosphere.',
    sortOrder: 10,
  },
];

export type OfferType = 'discount' | 'seasonal' | 'promo' | 'limited';

export interface SpecialOfferRecord {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  offerType: OfferType;
  badgeText: string;
  validUntil: string;
  active: boolean;
  isDemo: boolean;
  sortOrder: number;
}

export const INITIAL_SPECIAL_OFFERS: SpecialOfferRecord[] = [
  {
    id: 'offer-family-table',
    title: 'Family Celebration & Group Dining',
    subtitle: 'Private Booth Arrangements · Advance Booking',
    description:
      'Hosting a birthday dinner, anniversary, or family reunion? Reserve ahead via WhatsApp so our hospitality team prepares dedicated group seating for your guests.',
    offerType: 'seasonal',
    badgeText: 'Group Hospitality',
    validUntil: 'Available on Advance Booking',
    active: true,
    isDemo: false,
    sortOrder: 1,
  },
  {
    id: 'offer-weekend-specials',
    title: 'Weekend Chef’s Kitchen Highlights',
    subtitle: 'Freshly Prepared Indian & Chinese Favorites',
    description:
      'Ask our staff about today’s freshly prepared chef specials, seasonal platters, and direct takeaway pre-orders when you dine with us or message on WhatsApp.',
    offerType: 'limited',
    badgeText: 'Exclusive Inquiry',
    validUntil: 'Confirm Daily via Desk',
    active: true,
    isDemo: false,
    sortOrder: 2,
  },
];

export interface ReservationRecord {
  id: string;
  customerName: string;
  phoneNumber: string;
  guests: number;
  preferredDate: string;
  preferredTime: string;
  specialRequests: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  adminNote?: string;
  createdAtMs: number;
}

export interface WebsiteFeedbackRecord {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  visitType: string;
  approved: boolean;
  createdAtMs: number;
}

export interface ContactMessageRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'resolved';
  createdAtMs: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-reservation',
    question: 'How do table reservations work at Olive Garden Restaurant?',
    answer:
      'Submit your preferred date, time, and party size through our online reservation form. Your request is logged for our desk and prepares a direct WhatsApp message to +91 7872216829. Your table is confirmed as soon as our team replies.',
  },
  {
    id: 'faq-veg',
    question: 'Do you serve pure vegetarian dishes alongside non-vegetarian specialties?',
    answer:
      'Yes — use the Vegetarian filter in our Menu to explore our vegetarian starters, curries, Indo-Chinese dishes, desserts, and chilled beverages, or message +91 7872216829 for kitchen recommendations.',
  },
  {
    id: 'faq-order',
    question: 'How can I place a takeaway or dine-in pre-order?',
    answer:
      'Add your favorite dishes to the Order Bag directly from the menu, add any spice or preparation notes, and tap "Place Order on WhatsApp" to send your selection straight to our restaurant desk.',
  },
  {
    id: 'faq-groups',
    question: 'Can we book seating for birthdays or family gatherings?',
    answer:
      'Yes, our reservation form accepts group requests up to 20 guests, and for larger celebrations you can call +91 7872216829 directly so we can arrange comfortable booth seating.',
  },
  {
    id: 'faq-hours',
    question: 'How can I verify today’s opening hours or current prices?',
    answer:
      'Check our Opening Hours section below or reach us instantly via Call or WhatsApp at +91 7872216829 for live kitchen availability, holiday schedules, and current dish pricing.',
  },
];

export const AVAILABLE_ASSET_PHOTOS = [
  { label: 'Olive Garden Storefront (Hero)', url: '/assets/aistudio/IMG_20261128_055943_edca1344.png' },
  { label: 'Garden Exterior Wide', url: '/assets/olive/exterior-hero.jpg' },
  { label: 'Garden Pathway', url: '/assets/olive/exterior-garden.jpg' },
  { label: 'Main Dining Room', url: '/assets/olive/interior-main-dining.jpg' },
  { label: 'Evening Ambience', url: '/assets/olive/interior-ambience.jpg' },
  { label: 'Booth Seating', url: '/assets/olive/interior-seating.jpg' },
  { label: 'Interior Decor', url: '/assets/olive/interior-decor.jpg' },
  { label: 'Crispy Starter & Tandoor Platter', url: '/assets/olive/food-starters.jpg?v=hd2' },
  { label: 'Aromatic Dum Biryani', url: '/assets/olive/food-indian-biryani.jpg?v=hd2' },
  { label: 'Wok-Tossed Chilli & Manchurian', url: '/assets/olive/food-chinese.jpg?v=hd2' },
  { label: "Chef's Royal Handi Curry", url: '/assets/olive/food-main-course.jpg?v=hd2' },
  { label: 'Signature Paneer Curry & Roti', url: '/assets/olive/food-paneer-roti.jpg?v=hd2' },
  { label: 'Warm Saffron Gulab Jamun', url: '/assets/olive/food-desserts.jpg?v=hd2' },
  { label: 'Chilled Dry-Fruit Sweet Lassi', url: '/assets/olive/food-beverages.jpg?v=hd2' },
] as const;
