import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  INITIAL_GALLERY_PHOTOS,
  INITIAL_MENU_CATEGORIES,
  INITIAL_MENU_ITEMS,
  INITIAL_OPENING_HOURS,
  INITIAL_SETTINGS,
  INITIAL_SPECIAL_OFFERS,
  type ContactMessageRecord,
  type GalleryPhoto,
  type MenuCategoryRecord,
  type MenuDishRecord,
  type ReservationRecord,
  type RestaurantSettings,
  type SpecialOfferRecord,
  type WebsiteFeedbackRecord,
} from '../data/restaurant';

function generateSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36);
  return `${prefix}-${ts}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function toMillis(ts: unknown): number {
  if (ts instanceof Timestamp) return ts.toMillis();
  if (typeof ts === 'number') return ts;
  return Date.now();
}

export interface ReservationSubmitInput {
  customerName: string;
  phoneNumber: string;
  guests: number;
  preferredDate: string;
  preferredTime: string;
  specialRequests: string;
}

export interface FeedbackSubmitInput {
  authorName: string;
  rating: number;
  comment: string;
  visitType: string;
}

export interface ContactSubmitInput {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

interface RestaurantDataContextValue {
  // Auth
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInAsAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;

  // Public Data (falls back gracefully to demonstration data until admin saves to Firestore)
  settings: RestaurantSettings;
  categories: MenuCategoryRecord[];
  menuItems: MenuDishRecord[];
  galleryPhotos: GalleryPhoto[];
  offers: SpecialOfferRecord[];
  publicFeedback: WebsiteFeedbackRecord[];
  usingSeededMenu: boolean;
  usingSeededGallery: boolean;
  usingSeededOffers: boolean;

  // Admin-only Data (only subscribed when isAdmin === true)
  reservations: ReservationRecord[];
  allFeedback: WebsiteFeedbackRecord[];
  contactMessages: ContactMessageRecord[];

  // Public Write Actions
  submitReservation: (input: ReservationSubmitInput) => Promise<string>;
  submitWebsiteFeedback: (input: FeedbackSubmitInput) => Promise<string>;
  submitContactMessage: (input: ContactSubmitInput) => Promise<string>;

  // Admin Write Actions
  saveSettings: (next: RestaurantSettings) => Promise<void>;
  saveMenuCategory: (cat: MenuCategoryRecord) => Promise<void>;
  deleteMenuCategory: (id: string) => Promise<void>;
  saveMenuItem: (item: MenuDishRecord) => Promise<void>;
  deleteMenuItem: (id: string) => Promise<void>;
  saveGalleryPhoto: (photo: GalleryPhoto) => Promise<void>;
  deleteGalleryPhoto: (id: string) => Promise<void>;
  saveOffer: (offer: SpecialOfferRecord) => Promise<void>;
  deleteOffer: (id: string) => Promise<void>;
  updateReservationStatus: (
    id: string,
    status: ReservationRecord['status'],
    adminNote?: string
  ) => Promise<void>;
  deleteReservation: (id: string) => Promise<void>;
  setFeedbackApproved: (id: string, approved: boolean) => Promise<void>;
  deleteFeedback: (id: string) => Promise<void>;
  updateContactStatus: (
    id: string,
    status: ContactMessageRecord['status']
  ) => Promise<void>;
  deleteContactMessage: (id: string) => Promise<void>;
  seedInitialCatalogToDatabase: () => Promise<void>;
}

const RestaurantDataContext = createContext<RestaurantDataContextValue | null>(
  null
);

export function RestaurantDataProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [settings, setSettings] = useState<RestaurantSettings>(INITIAL_SETTINGS);
  const [firestoreCategories, setFirestoreCategories] = useState<
    MenuCategoryRecord[] | null
  >(null);
  const [firestoreItems, setFirestoreItems] = useState<MenuDishRecord[] | null>(
    null
  );
  const [firestoreGallery, setFirestoreGallery] = useState<
    GalleryPhoto[] | null
  >(null);
  const [firestoreOffers, setFirestoreOffers] = useState<
    SpecialOfferRecord[] | null
  >(null);
  const [publicFeedback, setPublicFeedback] = useState<WebsiteFeedbackRecord[]>(
    []
  );

  // Admin-only streams
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [allFeedback, setAllFeedback] = useState<WebsiteFeedbackRecord[]>([]);
  const [contactMessages, setContactMessages] = useState<
    ContactMessageRecord[]
  >([]);

  // Track Firebase Auth + Admin role
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (
        nextUser.emailVerified &&
        nextUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
      ) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(nextUser.emailVerified && adminSnap.exists());
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  // Public listeners: Settings, Categories, MenuItems, Gallery, Offers, Approved Website Feedback
  useEffect(() => {
    const unsubSettings = onSnapshot(
      doc(db, 'settings', 'public'),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data();
        setSettings({
          restaurantName:
            typeof data.restaurantName === 'string'
              ? data.restaurantName
              : INITIAL_SETTINGS.restaurantName,
          phoneDisplay:
            typeof data.phoneDisplay === 'string'
              ? data.phoneDisplay
              : INITIAL_SETTINGS.phoneDisplay,
          phoneDigits:
            typeof data.phoneDigits === 'string'
              ? data.phoneDigits
              : INITIAL_SETTINGS.phoneDigits,
          addressLabel:
            typeof data.addressLabel === 'string'
              ? data.addressLabel
              : INITIAL_SETTINGS.addressLabel,
          mapDestination:
            typeof data.mapDestination === 'string'
              ? data.mapDestination
              : INITIAL_SETTINGS.mapDestination,
          googleReviewUrl:
            typeof data.googleReviewUrl === 'string'
              ? data.googleReviewUrl
              : '',
          googlePlaceId:
            typeof data.googlePlaceId === 'string' ? data.googlePlaceId : '',
          instagramUrl:
            typeof data.instagramUrl === 'string' ? data.instagramUrl : '',
          facebookUrl:
            typeof data.facebookUrl === 'string' ? data.facebookUrl : '',
          youtubeUrl:
            typeof data.youtubeUrl === 'string' ? data.youtubeUrl : '',
          whatsappUrl:
            typeof data.whatsappUrl === 'string'
              ? data.whatsappUrl
              : INITIAL_SETTINGS.whatsappUrl,
          announcementActive: Boolean(data.announcementActive),
          announcementType: data.announcementType ?? 'notice',
          announcementText:
            typeof data.announcementText === 'string'
              ? data.announcementText
              : '',
          announcementLinkText:
            typeof data.announcementLinkText === 'string'
              ? data.announcementLinkText
              : '',
          announcementLinkHref:
            typeof data.announcementLinkHref === 'string'
              ? data.announcementLinkHref
              : '',
          hoursConfigured: Boolean(data.hoursConfigured),
          openingHours:
            Array.isArray(data.openingHours) && data.openingHours.length === 7
              ? data.openingHours
              : INITIAL_OPENING_HOURS,
        });
      },
      (err) => {
        console.warn('Settings snapshot fallback:', err.message);
      }
    );

    const unsubCategories = onSnapshot(
      collection(db, 'menuCategories'),
      (snap) => {
        if (snap.empty) {
          setFirestoreCategories(null);
          return;
        }
        const list: MenuCategoryRecord[] = snap.docs
          .map((d) => {
            const v = d.data();
            return {
              id: d.id,
              label: String(v.label ?? ''),
              intro: String(v.intro ?? ''),
              imageUrl: String(v.imageUrl ?? ''),
              secondaryImageUrl: String(v.secondaryImageUrl ?? ''),
              imageAlt: String(v.imageAlt ?? ''),
              sortOrder: Number(v.sortOrder ?? 0),
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setFirestoreCategories(list);
      },
      (err) => {
        console.warn('Menu categories snapshot fallback:', err.message);
      }
    );

    const unsubItems = onSnapshot(
      collection(db, 'menuItems'),
      (snap) => {
        if (snap.empty) {
          setFirestoreItems(null);
          return;
        }
        const list: MenuDishRecord[] = snap.docs
          .map((d) => {
            const v = d.data();
            return {
              id: d.id,
              categoryId: String(v.categoryId ?? 'starters'),
              name: String(v.name ?? ''),
              description: String(v.description ?? ''),
              priceLabel: String(v.priceLabel ?? ''),
              numericPrice: Number(v.numericPrice ?? 0),
              portionNote: String(v.portionNote ?? ''),
              imageUrl: String(v.imageUrl ?? ''),
              available: Boolean(v.available),
              isVegetarian: Boolean(v.isVegetarian),
              isFeatured: Boolean(v.isFeatured),
              isDemo: Boolean(v.isDemo),
              sortOrder: Number(v.sortOrder ?? 0),
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setFirestoreItems(list);
      },
      (err) => {
        console.warn('Menu items snapshot fallback:', err.message);
      }
    );

    const unsubGallery = onSnapshot(
      collection(db, 'gallery'),
      (snap) => {
        if (snap.empty) {
          setFirestoreGallery(null);
          return;
        }
        const list: GalleryPhoto[] = snap.docs
          .map((d) => {
            const v = d.data();
            return {
              id: d.id,
              title: String(v.title ?? ''),
              category: (v.category ?? 'dining') as GalleryPhoto['category'],
              categoryLabel: String(v.categoryLabel ?? ''),
              src: String(v.src ?? ''),
              alt: String(v.alt ?? ''),
              caption: String(v.caption ?? ''),
              sortOrder: Number(v.sortOrder ?? 0),
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setFirestoreGallery(list);
      },
      (err) => {
        console.warn('Gallery snapshot fallback:', err.message);
      }
    );

    const unsubOffers = onSnapshot(
      collection(db, 'offers'),
      (snap) => {
        if (snap.empty) {
          setFirestoreOffers(null);
          return;
        }
        const list: SpecialOfferRecord[] = snap.docs
          .map((d) => {
            const v = d.data();
            return {
              id: d.id,
              title: String(v.title ?? ''),
              subtitle: String(v.subtitle ?? ''),
              description: String(v.description ?? ''),
              offerType: (v.offerType ?? 'promo') as SpecialOfferRecord['offerType'],
              badgeText: String(v.badgeText ?? ''),
              validUntil: String(v.validUntil ?? ''),
              active: Boolean(v.active),
              isDemo: Boolean(v.isDemo),
              sortOrder: Number(v.sortOrder ?? 0),
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setFirestoreOffers(list);
      },
      (err) => {
        console.warn('Offers snapshot fallback:', err.message);
      }
    );

    const unsubFeedback = onSnapshot(
      query(collection(db, 'feedback'), where('approved', '==', true)),
      (snap) => {
        const list: WebsiteFeedbackRecord[] = snap.docs
          .map((d) => {
            const v = d.data();
            return {
              id: d.id,
              authorName: String(v.authorName ?? ''),
              rating: Number(v.rating ?? 5),
              comment: String(v.comment ?? ''),
              visitType: String(v.visitType ?? 'Dine-in Guest'),
              approved: Boolean(v.approved),
              createdAtMs: toMillis(v.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setPublicFeedback(list);
      },
      (err) => {
        console.warn('Public feedback snapshot fallback:', err.message);
      }
    );

    return () => {
      unsubSettings();
      unsubCategories();
      unsubItems();
      unsubGallery();
      unsubOffers();
      unsubFeedback();
    };
  }, []);

  // Admin-only listeners (PII isolated)
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setReservations([]);
      setAllFeedback([]);
      setContactMessages([]);
      return;
    }

    const unsubReservations = onSnapshot(
      collection(db, 'reservations'),
      (snap) => {
        const list: ReservationRecord[] = snap.docs
          .map((d) => {
            const v = d.data();
            return {
              id: d.id,
              customerName: String(v.customerName ?? ''),
              phoneNumber: String(v.phoneNumber ?? ''),
              guests: Number(v.guests ?? 2),
              preferredDate: String(v.preferredDate ?? ''),
              preferredTime: String(v.preferredTime ?? ''),
              specialRequests: String(v.specialRequests ?? ''),
              status: (v.status ?? 'pending') as ReservationRecord['status'],
              adminNote: typeof v.adminNote === 'string' ? v.adminNote : '',
              createdAtMs: toMillis(v.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setReservations(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'reservations')
    );

    const unsubAllFeedback = onSnapshot(
      collection(db, 'feedback'),
      (snap) => {
        const list: WebsiteFeedbackRecord[] = snap.docs
          .map((d) => {
            const v = d.data();
            return {
              id: d.id,
              authorName: String(v.authorName ?? ''),
              rating: Number(v.rating ?? 5),
              comment: String(v.comment ?? ''),
              visitType: String(v.visitType ?? ''),
              approved: Boolean(v.approved),
              createdAtMs: toMillis(v.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAllFeedback(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'feedback')
    );

    const unsubMessages = onSnapshot(
      collection(db, 'contactMessages'),
      (snap) => {
        const list: ContactMessageRecord[] = snap.docs
          .map((d) => {
            const v = d.data();
            return {
              id: d.id,
              name: String(v.name ?? ''),
              phone: String(v.phone ?? ''),
              email: String(v.email ?? ''),
              subject: String(v.subject ?? ''),
              message: String(v.message ?? ''),
              status: (v.status ?? 'new') as ContactMessageRecord['status'],
              createdAtMs: toMillis(v.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setContactMessages(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'contactMessages')
    );

    return () => {
      unsubReservations();
      unsubAllFeedback();
      unsubMessages();
    };
  }, [authReady, isAdmin]);

  // Auth helpers
  const signInAsAdmin = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const signOutAdmin = async () => {
    await signOut(auth);
  };

  // Public writes (strictly synchronized with firebase-blueprint.json & firestore.rules)
  const submitReservation = async (
    input: ReservationSubmitInput
  ): Promise<string> => {
    const id = generateSafeId('res');
    const path = `reservations/${id}`;
    const payload = {
      customerName: clampString(input.customerName, 100),
      phoneNumber: clampString(input.phoneNumber, 24),
      guests: Math.min(50, Math.max(1, Math.round(input.guests))),
      preferredDate: clampString(input.preferredDate, 10),
      preferredTime: clampString(input.preferredTime, 30),
      specialRequests: clampString(input.specialRequests, 300),
      status: 'pending' as const,
      createdAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'reservations', id), payload);
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const submitWebsiteFeedback = async (
    input: FeedbackSubmitInput
  ): Promise<string> => {
    const id = generateSafeId('fb');
    const path = `feedback/${id}`;
    const payload = {
      authorName: clampString(input.authorName, 80),
      rating: Math.min(5, Math.max(1, Math.round(input.rating))),
      comment: clampString(input.comment, 500),
      visitType: clampString(input.visitType || 'Dine-in Guest', 60),
      approved: true,
      createdAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'feedback', id), payload);
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const submitContactMessage = async (
    input: ContactSubmitInput
  ): Promise<string> => {
    const id = generateSafeId('msg');
    const path = `contactMessages/${id}`;
    const payload = {
      name: clampString(input.name, 100),
      phone: clampString(input.phone, 24),
      email: clampString(input.email, 120),
      subject: clampString(input.subject, 120),
      message: clampString(input.message, 800),
      status: 'new' as const,
      createdAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, 'contactMessages', id), payload);
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  // Admin writes
  const saveSettings = async (next: RestaurantSettings) => {
    const path = 'settings/public';
    const sanitizedHours =
      next.openingHours.length === 7
        ? next.openingHours.map((h) => ({
            day: clampString(h.day, 20),
            isOpen: Boolean(h.isOpen),
            openTime: clampString(h.openTime, 10),
            closeTime: clampString(h.closeTime, 10),
            note: clampString(h.note, 80),
          }))
        : INITIAL_OPENING_HOURS;

    const payload = {
      restaurantName: clampString(next.restaurantName || INITIAL_SETTINGS.restaurantName, 100),
      phoneDisplay: clampString(next.phoneDisplay || INITIAL_SETTINGS.phoneDisplay, 30),
      phoneDigits: (next.phoneDigits || INITIAL_SETTINGS.phoneDigits)
        .replace(/\D/g, '')
        .slice(0, 20),
      addressLabel: clampString(next.addressLabel || INITIAL_SETTINGS.addressLabel, 260),
      mapDestination: clampString(next.mapDestination || INITIAL_SETTINGS.mapDestination, 200),
      googleReviewUrl: clampString(next.googleReviewUrl, 500),
      googlePlaceId: next.googlePlaceId.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 150),
      instagramUrl: clampString(next.instagramUrl, 300),
      facebookUrl: clampString(next.facebookUrl, 300),
      youtubeUrl: clampString(next.youtubeUrl, 300),
      whatsappUrl: clampString(next.whatsappUrl || INITIAL_SETTINGS.whatsappUrl, 300),
      announcementActive: Boolean(next.announcementActive),
      announcementType: next.announcementType,
      announcementText: clampString(next.announcementText, 220),
      announcementLinkText: clampString(next.announcementLinkText, 40),
      announcementLinkHref: clampString(next.announcementLinkHref, 120),
      hoursConfigured: Boolean(next.hoursConfigured),
      openingHours: sanitizedHours,
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'settings', 'public'), payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const saveMenuCategory = async (cat: MenuCategoryRecord) => {
    const safeId =
      cat.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) ||
      generateSafeId('cat');
    const path = `menuCategories/${safeId}`;
    try {
      await setDoc(doc(db, 'menuCategories', safeId), {
        label: clampString(cat.label, 60),
        intro: clampString(cat.intro, 300),
        imageUrl: clampString(cat.imageUrl, 500),
        secondaryImageUrl: clampString(cat.secondaryImageUrl, 500),
        imageAlt: clampString(cat.imageAlt || cat.label, 200),
        sortOrder: Math.max(0, Math.min(1000, Number(cat.sortOrder) || 0)),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteMenuCategory = async (id: string) => {
    const path = `menuCategories/${id}`;
    try {
      await deleteDoc(doc(db, 'menuCategories', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveMenuItem = async (item: MenuDishRecord) => {
    const safeId =
      item.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) ||
      generateSafeId('dish');
    const path = `menuItems/${safeId}`;
    try {
      await setDoc(doc(db, 'menuItems', safeId), {
        categoryId:
          item.categoryId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) ||
          'starters',
        name: clampString(item.name, 100),
        description: clampString(item.description, 350),
        priceLabel: clampString(item.priceLabel || 'Ask for Price', 40),
        numericPrice: Math.max(
          0,
          Math.min(100000, Number(item.numericPrice) || 0)
        ),
        portionNote: clampString(item.portionNote, 80),
        imageUrl: clampString(item.imageUrl, 500),
        available: Boolean(item.available),
        isVegetarian: Boolean(item.isVegetarian),
        isFeatured: Boolean(item.isFeatured),
        isDemo: Boolean(item.isDemo),
        sortOrder: Math.max(0, Math.min(10000, Number(item.sortOrder) || 0)),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteMenuItem = async (id: string) => {
    const path = `menuItems/${id}`;
    try {
      await deleteDoc(doc(db, 'menuItems', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveGalleryPhoto = async (photo: GalleryPhoto) => {
    const safeId =
      photo.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) ||
      generateSafeId('photo');
    const path = `gallery/${safeId}`;
    try {
      await setDoc(doc(db, 'gallery', safeId), {
        title: clampString(photo.title, 120),
        category: photo.category,
        categoryLabel: clampString(photo.categoryLabel || photo.category, 60),
        src: clampString(photo.src, 500),
        alt: clampString(photo.alt || photo.title, 220),
        caption: clampString(photo.caption, 300),
        sortOrder: Math.max(0, Math.min(1000, Number(photo.sortOrder) || 0)),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteGalleryPhoto = async (id: string) => {
    const path = `gallery/${id}`;
    try {
      await deleteDoc(doc(db, 'gallery', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveOffer = async (offer: SpecialOfferRecord) => {
    const safeId =
      offer.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) ||
      generateSafeId('offer');
    const path = `offers/${safeId}`;
    try {
      await setDoc(doc(db, 'offers', safeId), {
        title: clampString(offer.title, 120),
        subtitle: clampString(offer.subtitle, 160),
        description: clampString(offer.description, 400),
        offerType: offer.offerType,
        badgeText: clampString(offer.badgeText, 40),
        validUntil: clampString(offer.validUntil, 60),
        active: Boolean(offer.active),
        isDemo: Boolean(offer.isDemo),
        sortOrder: Math.max(0, Math.min(1000, Number(offer.sortOrder) || 0)),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteOffer = async (id: string) => {
    const path = `offers/${id}`;
    try {
      await deleteDoc(doc(db, 'offers', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const updateReservationStatus = async (
    id: string,
    status: ReservationRecord['status'],
    adminNote = ''
  ) => {
    const path = `reservations/${id}`;
    try {
      await updateDoc(doc(db, 'reservations', id), {
        status,
        adminNote: clampString(adminNote, 300),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteReservation = async (id: string) => {
    const path = `reservations/${id}`;
    try {
      await deleteDoc(doc(db, 'reservations', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const setFeedbackApproved = async (id: string, approved: boolean) => {
    const path = `feedback/${id}`;
    try {
      await updateDoc(doc(db, 'feedback', id), { approved });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteFeedback = async (id: string) => {
    const path = `feedback/${id}`;
    try {
      await deleteDoc(doc(db, 'feedback', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const updateContactStatus = async (
    id: string,
    status: ContactMessageRecord['status']
  ) => {
    const path = `contactMessages/${id}`;
    try {
      await updateDoc(doc(db, 'contactMessages', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteContactMessage = async (id: string) => {
    const path = `contactMessages/${id}`;
    try {
      await deleteDoc(doc(db, 'contactMessages', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const seedInitialCatalogToDatabase = async () => {
    await saveSettings(settings);
    for (const cat of INITIAL_MENU_CATEGORIES) {
      await saveMenuCategory(cat);
    }
    for (const item of INITIAL_MENU_ITEMS) {
      await saveMenuItem(item);
    }
    for (const photo of INITIAL_GALLERY_PHOTOS) {
      await saveGalleryPhoto(photo);
    }
    for (const offer of INITIAL_SPECIAL_OFFERS) {
      await saveOffer(offer);
    }
  };

  const value = useMemo<RestaurantDataContextValue>(
    () => ({
      user,
      authReady,
      isAdmin,
      signInAsAdmin,
      signOutAdmin,
      settings,
      categories: firestoreCategories ?? INITIAL_MENU_CATEGORIES,
      menuItems: firestoreItems ?? INITIAL_MENU_ITEMS,
      galleryPhotos: firestoreGallery ?? INITIAL_GALLERY_PHOTOS,
      offers: firestoreOffers ?? INITIAL_SPECIAL_OFFERS,
      publicFeedback,
      usingSeededMenu: firestoreItems === null,
      usingSeededGallery: firestoreGallery === null,
      usingSeededOffers: firestoreOffers === null,
      reservations,
      allFeedback,
      contactMessages,
      submitReservation,
      submitWebsiteFeedback,
      submitContactMessage,
      saveSettings,
      saveMenuCategory,
      deleteMenuCategory,
      saveMenuItem,
      deleteMenuItem,
      saveGalleryPhoto,
      deleteGalleryPhoto,
      saveOffer,
      deleteOffer,
      updateReservationStatus,
      deleteReservation,
      setFeedbackApproved,
      deleteFeedback,
      updateContactStatus,
      deleteContactMessage,
      seedInitialCatalogToDatabase,
    }),
    [
      user,
      authReady,
      isAdmin,
      settings,
      firestoreCategories,
      firestoreItems,
      firestoreGallery,
      firestoreOffers,
      publicFeedback,
      reservations,
      allFeedback,
      contactMessages,
    ]
  );

  return (
    <RestaurantDataContext.Provider value={value}>
      {children}
    </RestaurantDataContext.Provider>
  );
}

export function useRestaurantData() {
  const ctx = useContext(RestaurantDataContext);
  if (!ctx) {
    throw new Error(
      'useRestaurantData must be used inside RestaurantDataProvider'
    );
  }
  return ctx;
}
