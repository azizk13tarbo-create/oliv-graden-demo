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
    'Call or WhatsApp +91 7872216829 for landmark directions and an instant location pin.',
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
  'mc-1': { collection: 'chef-special', offerBadge: "Chef's Special" },
  'in-1': { collection: 'chef-special', offerBadge: "Chef's Signature" },
  'mc-2': { collection: 'best-seller', offerBadge: 'Most Ordered' },
  'ch-1': { collection: 'best-seller', offerBadge: 'Best Seller' },
  'st-3': { collection: 'best-seller', offerBadge: 'Guest Favorite' },
  'st-1': { collection: 'best-seller', offerBadge: 'Crisp Classic' },
  'st-4': { collection: 'todays-special', offerBadge: "Today's Special" },
  'bv-1': { collection: 'todays-special', offerBadge: 'Fresh Pour' },
};

export const PRINTED_MENU_PAGES = [
  {
    id: 'menu-page-04',
    title: 'Chinese Dishes, Fried Rice & Indian Pulao',
    subtitle: 'Official Printed Menu · Page 04 (Inclusive of GST)',
    imageUrl: '/assets/olive/menu-card-page-04.jpg?v=sharp2',
  },
  {
    id: 'menu-page-07',
    title: 'Rotis, Naan, Papad, Salad, Ice Cream, Coffee & Lassi',
    subtitle: 'Official Printed Menu · Page 07 (Inclusive of GST)',
    imageUrl: '/assets/olive/menu-card-page-07.jpg?v=sharp2',
  },
] as const;

export const INITIAL_MENU_CATEGORIES: MenuCategoryRecord[] = [
  {
    id: 'starters',
    label: 'Starters',
    intro:
      'Crisp, freshly plated appetizers, fried starters, and smoky tandoor kababs prepared to order for sharing around the table.',
    imageUrl: '/assets/olive/food-starters.jpg?v=sharp2',
    secondaryImageUrl: '/assets/olive/food-multani-kabab.jpg?v=sharp2',
    imageAlt: 'Freshly prepared starters served at Olive Garden Restaurant',
    sortOrder: 1,
  },
  {
    id: 'main-course',
    label: 'Main Course',
    intro:
      'Slow-simmered Mutton Handi, rich Paneer Butter Masala, and freshly baked tandoor breads crafted for hearty family dining.',
    imageUrl: '/assets/olive/food-main-course.jpg?v=sharp2',
    secondaryImageUrl: '/assets/olive/food-paneer-roti.jpg?v=sharp2',
    imageAlt: 'Rich main course curry served warm at Olive Garden Restaurant',
    sortOrder: 2,
  },
  {
    id: 'indian',
    label: 'Indian Food',
    intro:
      'Aromatic slow-cooked Mutton and Chicken Biryanis layered with fragrant basmati rice and served with crisp fresh salad.',
    imageUrl: '/assets/olive/food-indian-biryani.jpg?v=sharp2',
    secondaryImageUrl: '/assets/olive/food-indian.jpg?v=sharp2',
    imageAlt: 'Traditional Indian biryani served at Olive Garden Restaurant',
    sortOrder: 3,
  },
  {
    id: 'chinese',
    label: 'Chinese Food',
    intro:
      'Savory wok-tossed Chilli Chicken, crispy Chicken Drumsticks, and fiery glazed Chicken Satay served piping hot.',
    imageUrl: '/assets/olive/food-chinese.jpg?v=sharp2',
    secondaryImageUrl: '/assets/olive/food-satay.jpg?v=sharp2',
    imageAlt: 'Wok-tossed Chinese food served at Olive Garden Restaurant',
    sortOrder: 4,
  },
  {
    id: 'desserts',
    label: 'Desserts',
    intro:
      'Chilled house ice creams and special dessert collections straight from our printed menu card.',
    imageUrl: '',
    secondaryImageUrl: '',
    imageAlt: 'Special collection ice cream desserts at Olive Garden Restaurant',
    sortOrder: 5,
  },
  {
    id: 'beverages',
    label: 'Beverages',
    intro:
      'Chilled creamy Sweet Lassi garnished with nuts alongside fresh lime sodas, cold coffees, and house coolers.',
    imageUrl: '/assets/olive/food-beverages.jpg?v=sharp2',
    secondaryImageUrl: '',
    imageAlt: 'Chilled creamy Lassi garnished with nuts served at Olive Garden Restaurant',
    sortOrder: 6,
  },
];

export const INITIAL_MENU_ITEMS: MenuDishRecord[] = [
  // Starters
  {
    id: 'st-1',
    categoryId: 'starters',
    name: 'Fish Finger',
    description:
      'Golden crumb-fried fish fingers plated crisp on dark stoneware with sliced onions and dual house dipping sauces.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Crisp Starter',
    imageUrl: '/assets/olive/food-starters.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: true,
    isDemo: false,
    sortOrder: 1,
  },
  {
    id: 'st-2',
    categoryId: 'starters',
    name: 'Chicken Pakora',
    description:
      'Tender spiced chicken fritters fried to a golden crunch and served piping hot with tangy tomato and mustard dips.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Fresh to Order',
    imageUrl: '/assets/olive/food-pakora.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: false,
    isDemo: false,
    sortOrder: 2,
  },
  {
    id: 'st-3',
    categoryId: 'starters',
    name: 'Chicken Multani Kabab',
    description:
      'Stuffed tandoor-roasted kabab medallions finished with grated cheese, spiced fries, and fresh lemon garnish.',
    priceLabel: '₹270',
    numericPrice: 270,
    portionNote: 'Guest Favorite · 6 Pcs',
    imageUrl: '/assets/olive/food-multani-kabab.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: true,
    isDemo: false,
    sortOrder: 3,
  },
  {
    id: 'st-4',
    categoryId: 'starters',
    name: 'Chicken Jahangiri Kabab',
    description:
      'Rich, creamy charcoal-roasted royal kababs delicately spiced and finished with rose petals and aromatic butter.',
    priceLabel: '₹310',
    numericPrice: 310,
    portionNote: "Today's Special · 6 Pcs",
    imageUrl: '/assets/olive/food-jahangiri-kabab.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: true,
    isDemo: false,
    sortOrder: 4,
  },
  // Main Course
  {
    id: 'mc-1',
    categoryId: 'main-course',
    name: 'Mutton Handi',
    description:
      'Slow-simmered traditional Mutton Handi layered with roasted spices and rich thick gravy, garnished with grated cheese.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: "Chef's Special · Family Portion",
    imageUrl: '/assets/olive/food-main-course.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: true,
    isDemo: false,
    sortOrder: 5,
  },
  {
    id: 'mc-2',
    categoryId: 'main-course',
    name: 'Tandoori Roti & Paneer Butter Masala',
    description:
      'Soft cottage cheese simmered in creamy spiced masala, paired with blistered clay-oven tandoori roti.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Most Ordered · Vegetarian Favorite',
    imageUrl: '/assets/olive/food-paneer-roti.jpg?v=sharp2',
    available: true,
    isVegetarian: true,
    isFeatured: true,
    isDemo: false,
    sortOrder: 6,
  },
  // Indian Food
  {
    id: 'in-1',
    categoryId: 'indian',
    name: 'Mutton Biryani',
    description:
      'Fragrant long-grain basmati rice slow-cooked with tender spiced mutton, golden potato, and whole aromatic masala.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: "Chef's Signature · Slow Cooked",
    imageUrl: '/assets/olive/food-indian-biryani.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: true,
    isDemo: false,
    sortOrder: 7,
  },
  {
    id: 'in-2',
    categoryId: 'indian',
    name: 'Chicken Biryani',
    description:
      'Aromatic house-spiced Chicken Biryani served piping hot in traditional handi bowls with crisp cucumber and onion salad.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Traditional Full Meal',
    imageUrl: '/assets/olive/food-indian.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: false,
    isDemo: false,
    sortOrder: 8,
  },
  // Chinese Food
  {
    id: 'ch-1',
    categoryId: 'chinese',
    name: 'Chilli Chicken (8 Pcs)',
    description:
      'High-flame wok-tossed Chilli Chicken glazed in savory garlic-soy gravy with crisp green capsicum and onions.',
    priceLabel: '₹190',
    numericPrice: 190,
    portionNote: 'Best Seller · 8 Pcs',
    imageUrl: '/assets/olive/food-chinese.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: true,
    isDemo: false,
    sortOrder: 9,
  },
  {
    id: 'ch-2',
    categoryId: 'chinese',
    name: 'Chicken Drumsticks',
    description:
      'Crispy tossed chicken drumsticks coated in a bold, tangy-spicy Indo-Chinese chilli garlic glaze.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Wok Fired Starter',
    imageUrl: '/assets/olive/food-starters-platter.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: false,
    isDemo: false,
    sortOrder: 10,
  },
  {
    id: 'ch-3',
    categoryId: 'chinese',
    name: 'Chicken Satay',
    description:
      'Fiery glazed skewered chicken strips wok-finished in house red oriental spices and served sizzling hot.',
    priceLabel: 'Ask for Price',
    numericPrice: 0,
    portionNote: 'Evening Favorite',
    imageUrl: '/assets/olive/food-satay.jpg?v=sharp2',
    available: true,
    isVegetarian: false,
    isFeatured: false,
    isDemo: false,
    sortOrder: 11,
  },
  // Desserts
  {
    id: 'ds-1',
    categoryId: 'desserts',
    name: 'Special Collection Ice Cream',
    description:
      'Chilled house dessert scoops from our Special Collection (Masoom ₹70 · Sweetheart ₹90 · Regular from ₹30).',
    priceLabel: '₹70',
    numericPrice: 70,
    portionNote: 'Inclusive of GST',
    imageUrl: '',
    available: true,
    isVegetarian: true,
    isFeatured: false,
    isDemo: false,
    sortOrder: 12,
  },
  // Beverages
  {
    id: 'bv-1',
    categoryId: 'beverages',
    name: 'Chilled Sweet Lassi',
    description:
      'Thick, hand-churned chilled sweet lassi garnished with crunchy chopped dry fruits (Fruit Lassi also available at ₹150).',
    priceLabel: '₹110',
    numericPrice: 110,
    portionNote: 'Fresh Pour · Inclusive of GST',
    imageUrl: '/assets/olive/food-beverages.jpg?v=sharp2',
    available: true,
    isVegetarian: true,
    isFeatured: true,
    isDemo: false,
    sortOrder: 13,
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
    src: '/assets/olive/food-indian-biryani.jpg?v=sharp2',
    alt: 'Mutton Biryani served fresh at Olive Garden Restaurant',
    title: 'Mutton Biryani Presentation',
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
    src: '/assets/olive/food-starters.jpg?v=sharp2',
    alt: 'Crispy Fish Fingers served with dipping sauces at Olive Garden Restaurant',
    title: 'Crispy Fish Finger Starter',
    category: 'food',
    categoryLabel: 'Food Photography',
    caption: 'Golden crisp appetizers cooked fresh to order for sharing with loved ones.',
    sortOrder: 5,
  },
  {
    id: 'food-kabab',
    src: '/assets/olive/food-multani-kabab.jpg?v=sharp2',
    alt: 'Chicken Multani Kabab plated with fries and lime at Olive Garden Restaurant',
    title: 'Chicken Multani Kabab',
    category: 'food',
    categoryLabel: 'Food Photography',
    caption: 'Charcoal-roasted tandoor kababs plated hot from our kitchen.',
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
    src: '/assets/olive/food-chinese.jpg?v=sharp2',
    alt: 'Savory wok-tossed Chilli Chicken prepared at Olive Garden Restaurant',
    title: 'Wok-Tossed Chilli Chicken',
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
  { label: 'Fish Finger', url: '/assets/olive/food-starters.jpg?v=sharp2' },
  { label: 'Chicken Pakora', url: '/assets/olive/food-pakora.jpg?v=sharp2' },
  { label: 'Chicken Multani Kabab', url: '/assets/olive/food-multani-kabab.jpg?v=sharp2' },
  { label: 'Chicken Jahangiri Kabab', url: '/assets/olive/food-jahangiri-kabab.jpg?v=sharp2' },
  { label: 'Mutton Handi', url: '/assets/olive/food-main-course.jpg?v=sharp2' },
  { label: 'Tandoori Roti & Paneer Butter Masala', url: '/assets/olive/food-paneer-roti.jpg?v=sharp2' },
  { label: 'Mutton Biryani', url: '/assets/olive/food-indian-biryani.jpg?v=sharp2' },
  { label: 'Chicken Biryani', url: '/assets/olive/food-indian.jpg?v=sharp2' },
  { label: 'Chilli Chicken', url: '/assets/olive/food-chinese.jpg?v=sharp2' },
  { label: 'Chicken Drumsticks', url: '/assets/olive/food-starters-platter.jpg?v=sharp2' },
  { label: 'Chicken Satay', url: '/assets/olive/food-satay.jpg?v=sharp2' },
  { label: 'Chilled Sweet Lassi', url: '/assets/olive/food-beverages.jpg?v=sharp2' },
] as const;
