import { useState, type FormEvent } from 'react';
import {
  Check,
  Image as ImageIcon,
  Leaf,
  Plus,
  Star,
  Tag,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react';
import {
  AVAILABLE_ASSET_PHOTOS,
  GALLERY_CATEGORY_LABELS,
  type GalleryPhoto,
  type MenuCategoryRecord,
  type MenuDishRecord,
  type OfferType,
  type SpecialOfferRecord,
} from '../../data/restaurant';
import { useRestaurantData } from '../../context/RestaurantDataContext';

const INPUT_CLASS =
  'mt-1 w-full min-h-[42px] rounded border border-[#E6DEC8] bg-[#F8F5ED]/60 px-3 py-2 text-sm text-[#242424] focus:border-[#C6A15B] focus:bg-white focus:outline-none';

export function AdminMenuPanel() {
  const {
    categories,
    menuItems,
    saveMenuCategory,
    deleteMenuCategory,
    saveMenuItem,
    deleteMenuItem,
  } = useRestaurantData();

  const [editingDish, setEditingDish] = useState<MenuDishRecord | null>(null);
  const [newCategoryLabel, setNewCategoryLabel] = useState('');
  const [newCategoryIntro, setNewCategoryIntro] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const startNewDish = () => {
    setEditingDish({
      id: '',
      categoryId: categories[0]?.id ?? 'starters',
      name: '',
      description: '',
      priceLabel: '₹ ',
      numericPrice: 0,
      portionNote: 'Full serving',
      imageUrl: AVAILABLE_ASSET_PHOTOS[7].url,
      available: true,
      isVegetarian: true,
      isFeatured: false,
      isDemo: false,
      sortOrder: menuItems.length + 1,
    });
  };

  const handleSaveDish = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingDish || !editingDish.name.trim()) return;
    setSaving(true);
    setFeedbackMsg('');
    try {
      await saveMenuItem(editingDish);
      setEditingDish(null);
      setFeedbackMsg('Menu item saved to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCategoryLabel.trim()) return;
    setSaving(true);
    try {
      const slug = newCategoryLabel
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const cat: MenuCategoryRecord = {
        id: slug || `cat-${Date.now()}`,
        label: newCategoryLabel.trim(),
        intro:
          newCategoryIntro.trim() ||
          `Explore our ${newCategoryLabel.trim()} selections.`,
        imageUrl: '',
        secondaryImageUrl: '',
        imageAlt: newCategoryLabel.trim(),
        sortOrder: categories.length + 1,
      };
      await saveMenuCategory(cat);
      setNewCategoryLabel('');
      setNewCategoryIntro('');
      setFeedbackMsg('Category added.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {feedbackMsg && (
        <div className="rounded bg-[#123D32] px-4 py-2.5 text-xs font-semibold text-white">
          {feedbackMsg}
        </div>
      )}

      {/* Dish Editor Card */}
      <div className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#123D32]">
              Digital Menu Items &amp; Featured Dishes
            </h3>
            <p className="text-xs text-[#242424]/75">
              Edit dish names, prices, availability, vegetarian flags, and featured highlights.
            </p>
          </div>
          <button
            type="button"
            onClick={startNewDish}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded bg-[#123D32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0C2B23]"
          >
            <Plus className="h-4 w-4 text-[#C6A15B]" />
            <span>Add Menu Item</span>
          </button>
        </div>

        {editingDish && (
          <form
            onSubmit={handleSaveDish}
            className="mt-5 rounded border border-[#C6A15B]/55 bg-[#F8F5ED] p-5 space-y-4"
          >
            <p className="text-sm font-bold text-[#123D32]">
              {editingDish.id
                ? `Edit Dish: ${editingDish.name}`
                : 'Create New Menu Item'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#123D32]">
                  Dish Name *
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={editingDish.name}
                  onChange={(e) =>
                    setEditingDish({ ...editingDish, name: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#123D32]">
                  Category *
                </label>
                <select
                  value={editingDish.categoryId}
                  onChange={(e) =>
                    setEditingDish({
                      ...editingDish,
                      categoryId: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#123D32]">
                  Display Price *
                </label>
                <input
                  type="text"
                  required
                  maxLength={40}
                  value={editingDish.priceLabel}
                  onChange={(e) => {
                    const text = e.target.value;
                    const parsed = Number(text.replace(/[^0-9.]/g, '')) || 0;
                    setEditingDish({
                      ...editingDish,
                      priceLabel: text,
                      numericPrice: parsed,
                    });
                  }}
                  placeholder="e.g. ₹ 240"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#123D32]">
                  Description
                </label>
                <textarea
                  rows={2}
                  maxLength={350}
                  value={editingDish.description}
                  onChange={(e) =>
                    setEditingDish({
                      ...editingDish,
                      description: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#123D32]">
                    Portion / Serving Note
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={editingDish.portionNote}
                    onChange={(e) =>
                      setEditingDish({
                        ...editingDish,
                        portionNote: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#123D32]">
                    Dish Photo (Select Restaurant Photo or Paste URL)
                  </label>
                  <select
                    value={
                      AVAILABLE_ASSET_PHOTOS.some(
                        (p) => p.url === editingDish.imageUrl
                      )
                        ? editingDish.imageUrl
                        : ''
                    }
                    onChange={(e) => {
                      if (e.target.value) {
                        setEditingDish({
                          ...editingDish,
                          imageUrl: e.target.value,
                        });
                      }
                    }}
                    className={INPUT_CLASS}
                  >
                    <option value="">Choose built-in photo or enter URL below</option>
                    {AVAILABLE_ASSET_PHOTOS.map((asset) => (
                      <option key={asset.url} value={asset.url}>
                        {asset.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    maxLength={500}
                    value={editingDish.imageUrl}
                    onChange={(e) =>
                      setEditingDish({
                        ...editingDish,
                        imageUrl: e.target.value,
                      })
                    }
                    placeholder="/assets/olive/food-starters.jpg or https://..."
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-semibold text-[#123D32]">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingDish.available}
                  onChange={(e) =>
                    setEditingDish({
                      ...editingDish,
                      available: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#123D32]"
                />
                <span>Available</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingDish.isVegetarian}
                  onChange={(e) =>
                    setEditingDish({
                      ...editingDish,
                      isVegetarian: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#123D32]"
                />
                <span>Vegetarian</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingDish.isFeatured}
                  onChange={(e) =>
                    setEditingDish({
                      ...editingDish,
                      isFeatured: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#123D32]"
                />
                <span>Highlight in Specials</span>
              </label>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded bg-[#123D32] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0C2B23] disabled:opacity-60"
              >
                <Check className="h-4 w-4 text-[#C6A15B]" />
                <span>{saving ? 'Saving…' : 'Save Dish'}</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingDish(null)}
                className="inline-flex min-h-[42px] items-center rounded border border-[#E6DEC8] bg-white px-4 py-2 text-sm font-semibold text-[#123D32]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Dish List */}
        <div className="mt-6 divide-y divide-[#EFE9DA] rounded border border-[#E6DEC8]">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 hover:bg-[#F8F5ED]/70"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sm text-[#123D32]">
                    {item.name}
                  </span>
                  <span className="text-xs font-bold text-[#8C6A2B] tabular-nums">
                    {item.priceLabel}
                  </span>
                  {item.isVegetarian && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#F8F5ED] border border-[#E6DEC8] px-2 py-0.5 text-[11px] font-semibold text-[#123D32]">
                      <Leaf className="h-3 w-3" /> Veg
                    </span>
                  )}
                  {item.isFeatured && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#123D32] px-2 py-0.5 text-[11px] font-semibold text-[#E8D2A3]">
                      <Star className="h-3 w-3" /> Featured
                    </span>
                  )}
                  {!item.available && (
                    <span className="rounded bg-[#EFE9DA] px-2 py-0.5 text-[11px] font-semibold text-[#242424]">
                      Unavailable
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[#242424]/70 truncate">
                  {item.categoryId} · {item.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditingDish(item)}
                  className="inline-flex min-h-[36px] items-center rounded border border-[#E6DEC8] bg-white px-3 py-1.5 text-xs font-semibold text-[#123D32] hover:border-[#C6A15B]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void saveMenuItem({ ...item, isFeatured: !item.isFeatured })
                  }
                  className="inline-flex min-h-[36px] items-center rounded border border-[#E6DEC8] bg-[#F8F5ED] px-3 py-1.5 text-xs font-semibold text-[#8C6A2B] hover:border-[#C6A15B]"
                >
                  {item.isFeatured ? 'Unfeature' : 'Feature'}
                </button>
                <button
                  type="button"
                  onClick={() => void deleteMenuItem(item.id)}
                  aria-label={`Delete ${item.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E6DEC8] bg-white text-[#123D32] hover:border-[#C6A15B]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Management */}
      <div className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="h-5 w-5 text-[#8C6A2B]" />
          <h3 className="font-serif text-xl font-semibold text-[#123D32]">
            Menu Categories
          </h3>
        </div>

        <form
          onSubmit={handleAddCategory}
          className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
        >
          <div className="sm:col-span-4">
            <label className="block text-xs font-semibold text-[#123D32]">
              New Category Name
            </label>
            <input
              type="text"
              maxLength={60}
              value={newCategoryLabel}
              onChange={(e) => setNewCategoryLabel(e.target.value)}
              placeholder="e.g. Tandoor Specials"
              className={INPUT_CLASS}
            />
          </div>
          <div className="sm:col-span-6">
            <label className="block text-xs font-semibold text-[#123D32]">
              Short Category Intro
            </label>
            <input
              type="text"
              maxLength={300}
              value={newCategoryIntro}
              onChange={(e) => setNewCategoryIntro(e.target.value)}
              placeholder="Short description shown when selected"
              className={INPUT_CLASS}
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[42px] w-full items-center justify-center rounded bg-[#123D32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0C2B23]"
            >
              Add
            </button>
          </div>
        </form>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="inline-flex items-center gap-2 rounded border border-[#E6DEC8] bg-[#F8F5ED] px-3 py-1.5 text-xs font-semibold text-[#123D32]"
            >
              <span>{cat.label}</span>
              <button
                type="button"
                onClick={() => void deleteMenuCategory(cat.id)}
                aria-label={`Delete category ${cat.label}`}
                className="text-[#8C6A2B] hover:text-[#123D32]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminGalleryPanel() {
  const { galleryPhotos, saveGalleryPhoto, deleteGalleryPhoto } =
    useRestaurantData();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryPhoto['category']>('food');
  const [src, setSrc] = useState<string>(AVAILABLE_ASSET_PHOTOS[7].url);
  const [caption, setCaption] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAddPhoto = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !src.trim()) return;
    setSaving(true);
    try {
      await saveGalleryPhoto({
        id: '',
        title: title.trim(),
        category,
        categoryLabel: GALLERY_CATEGORY_LABELS[category],
        src: src.trim(),
        alt: title.trim(),
        caption: caption.trim() || title.trim(),
        sortOrder: galleryPhotos.length + 1,
      });
      setTitle('');
      setCaption('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAddPhoto}
        className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5 text-[#8C6A2B]" />
          <h3 className="font-serif text-xl font-semibold text-[#123D32]">
            Add Gallery Photograph
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#123D32]">
              Photo Title *
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Signature Starter Platter"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#123D32]">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as GalleryPhoto['category'])
              }
              className={INPUT_CLASS}
            >
              <option value="food">Food Photography</option>
              <option value="dining">Restaurant Interior</option>
              <option value="ambience">Dining Experience</option>
              <option value="exterior">Special Occasions</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#123D32]">
              Photo Asset or HTTPS URL *
            </label>
            <select
              value={
                AVAILABLE_ASSET_PHOTOS.some((p) => p.url === src) ? src : ''
              }
              onChange={(e) => {
                if (e.target.value) setSrc(e.target.value);
              }}
              className={INPUT_CLASS}
            >
              <option value="">Choose built-in asset or type URL below</option>
              {AVAILABLE_ASSET_PHOTOS.map((asset) => (
                <option key={asset.url} value={asset.url}>
                  {asset.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              maxLength={500}
              value={src}
              onChange={(e) => setSrc(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            Caption
          </label>
          <input
            type="text"
            maxLength={300}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Brief caption displayed in lightbox"
            className={INPUT_CLASS}
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded bg-[#123D32] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0C2B23]"
        >
          <Plus className="h-4 w-4 text-[#C6A15B]" />
          <span>{saving ? 'Adding…' : 'Add to Gallery'}</span>
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryPhotos.map((photo) => (
          <div
            key={photo.id}
            className="overflow-hidden rounded border border-[#E6DEC8] bg-white"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="aspect-[16/10] w-full object-cover bg-[#EFE9DA]"
            />
            <div className="p-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#8C6A2B]">
                  {photo.categoryLabel}
                </p>
                <p className="truncate font-semibold text-sm text-[#123D32]">
                  {photo.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void deleteGalleryPhoto(photo.id)}
                aria-label={`Delete gallery photo ${photo.title}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#E6DEC8] text-[#123D32] hover:border-[#C6A15B]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminOffersAndBannerPanel() {
  const { settings, saveSettings, offers, saveOffer, deleteOffer } =
    useRestaurantData();

  const [announcementActive, setAnnouncementActive] = useState(
    settings.announcementActive
  );
  const [announcementType, setAnnouncementType] = useState(
    settings.announcementType
  );
  const [announcementText, setAnnouncementText] = useState(
    settings.announcementText
  );
  const [announcementLinkText, setAnnouncementLinkText] = useState(
    settings.announcementLinkText
  );
  const [announcementLinkHref, setAnnouncementLinkHref] = useState(
    settings.announcementLinkHref
  );
  const [savedMsg, setSavedMsg] = useState('');

  const [offerTitle, setOfferTitle] = useState('');
  const [offerSubtitle, setOfferSubtitle] = useState('');
  const [offerDesc, setOfferDesc] = useState('');
  const [offerType, setOfferType] = useState<OfferType>('discount');
  const [badgeText, setBadgeText] = useState('Exclusive Offer');
  const [validUntil, setValidUntil] = useState('');

  const handleSaveBanner = async (e: FormEvent) => {
    e.preventDefault();
    await saveSettings({
      ...settings,
      announcementActive,
      announcementType,
      announcementText,
      announcementLinkText,
      announcementLinkHref,
    });
    setSavedMsg('Top announcement banner updated.');
  };

  const handleCreateOffer = async (e: FormEvent) => {
    e.preventDefault();
    if (!offerTitle.trim() || !offerDesc.trim()) return;
    await saveOffer({
      id: '',
      title: offerTitle.trim(),
      subtitle: offerSubtitle.trim(),
      description: offerDesc.trim(),
      offerType,
      badgeText: badgeText.trim(),
      validUntil: validUntil.trim(),
      active: true,
      isDemo: false,
      sortOrder: offers.length + 1,
    });
    setOfferTitle('');
    setOfferSubtitle('');
    setOfferDesc('');
    setValidUntil('');
    setSavedMsg('Exclusive offer published.');
  };

  return (
    <div className="space-y-8">
      {savedMsg && (
        <div className="rounded bg-[#123D32] px-4 py-2.5 text-xs font-semibold text-white">
          {savedMsg}
        </div>
      )}

      {/* Announcement Banner Settings */}
      <form
        onSubmit={handleSaveBanner}
        className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6 space-y-4"
      >
        <h3 className="font-serif text-xl font-semibold text-[#123D32]">
          Top Website Announcement Banner
        </h3>
        <label className="inline-flex items-center gap-2 text-sm font-semibold text-[#123D32]">
          <input
            type="checkbox"
            checked={announcementActive}
            onChange={(e) => setAnnouncementActive(e.target.checked)}
            className="h-4 w-4 accent-[#123D32]"
          />
          <span>Show Announcement Banner on Website</span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#123D32]">
              Announcement Type
            </label>
            <select
              value={announcementType}
              onChange={(e) =>
                setAnnouncementType(
                  e.target.value as typeof announcementType
                )
              }
              className={INPUT_CLASS}
            >
              <option value="notice">General Notice</option>
              <option value="holiday">Holiday Hours</option>
              <option value="closure">Temporary Closure</option>
              <option value="event">Special Event</option>
              <option value="offer">Exclusive Offer</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#123D32]">
              Link Label (Optional)
            </label>
            <input
              type="text"
              maxLength={40}
              value={announcementLinkText}
              onChange={(e) => setAnnouncementLinkText(e.target.value)}
              placeholder="e.g. Book a Table"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#123D32]">
              Link Target (#section or URL)
            </label>
            <input
              type="text"
              maxLength={120}
              value={announcementLinkHref}
              onChange={(e) => setAnnouncementLinkHref(e.target.value)}
              placeholder="#reservations"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#123D32]">
            Banner Message *
          </label>
          <input
            type="text"
            maxLength={220}
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded bg-[#123D32] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0C2B23]"
        >
          <Check className="h-4 w-4 text-[#C6A15B]" />
          <span>Save Announcement Banner</span>
        </button>
      </form>

      {/* Special Offers CRUD */}
      <div className="rounded border border-[#E6DEC8] bg-white p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Tag className="h-5 w-5 text-[#8C6A2B]" />
          <h3 className="font-serif text-xl font-semibold text-[#123D32]">
            Exclusive Offers &amp; Promotions
          </h3>
        </div>

        <form onSubmit={handleCreateOffer} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#123D32]">
                Offer Title *
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={offerTitle}
                onChange={(e) => setOfferTitle(e.target.value)}
                placeholder="e.g. Weekend Family Feast"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#123D32]">
                Offer Type
              </label>
              <select
                value={offerType}
                onChange={(e) => setOfferType(e.target.value as OfferType)}
                className={INPUT_CLASS}
              >
                <option value="discount">Special Discount</option>
                <option value="seasonal">Seasonal Offer</option>
                <option value="promo">Promotional Announcement</option>
                <option value="limited">Limited-Time Offer</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#123D32]">
                Validity Label
              </label>
              <input
                type="text"
                maxLength={60}
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
                placeholder="e.g. Valid Fri–Sun"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#123D32]">
                Subtitle
              </label>
              <input
                type="text"
                maxLength={160}
                value={offerSubtitle}
                onChange={(e) => setOfferSubtitle(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#123D32]">
                Badge Label
              </label>
              <input
                type="text"
                maxLength={40}
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#123D32]">
              Description *
            </label>
            <textarea
              rows={2}
              required
              maxLength={400}
              value={offerDesc}
              onChange={(e) => setOfferDesc(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded bg-[#123D32] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0C2B23]"
          >
            <Plus className="h-4 w-4 text-[#C6A15B]" />
            <span>Publish Exclusive Offer</span>
          </button>
        </form>

        <div className="divide-y divide-[#EFE9DA] rounded border border-[#E6DEC8]">
          {offers.map((offer: SpecialOfferRecord) => (
            <div
              key={offer.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4"
            >
              <div>
                <p className="font-semibold text-sm text-[#123D32]">
                  {offer.title}{' '}
                  <span className="ml-2 text-xs font-semibold text-[#8C6A2B]">
                    ({offer.active ? 'Active' : 'Hidden'})
                  </span>
                </p>
                <p className="text-xs text-[#242424]/75">{offer.description}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    void saveOffer({ ...offer, active: !offer.active })
                  }
                  className="inline-flex min-h-[36px] items-center rounded border border-[#E6DEC8] bg-[#F8F5ED] px-3 py-1.5 text-xs font-semibold text-[#123D32]"
                >
                  {offer.active ? 'Hide' : 'Activate'}
                </button>
                <button
                  type="button"
                  onClick={() => void deleteOffer(offer.id)}
                  aria-label={`Delete offer ${offer.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#E6DEC8] text-[#123D32]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
