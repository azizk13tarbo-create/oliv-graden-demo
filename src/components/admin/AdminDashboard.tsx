import { useState } from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  Clock,
  Database,
  Image as ImageIcon,
  Inbox,
  Lock,
  LogOut,
  Megaphone,
  Settings,
  ShieldAlert,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { useRestaurantData } from '../../context/RestaurantDataContext';
import {
  AdminGalleryPanel,
  AdminMenuPanel,
  AdminOffersAndBannerPanel,
} from './AdminCatalogPanels';
import {
  AdminInfoAndSocialsPanel,
  AdminInquiriesPanel,
  AdminOpeningHoursPanel,
  AdminReservationsPanel,
  AdminReviewsAndFeedbackPanel,
} from './AdminOperationsPanels';

type AdminTab =
  | 'reservations'
  | 'menu'
  | 'offers'
  | 'gallery'
  | 'hours'
  | 'reviews'
  | 'settings'
  | 'inquiries';

interface AdminDashboardProps {
  onClose: () => void;
}

const ADMIN_TABS: { id: AdminTab; label: string; icon: typeof CalendarCheck }[] = [
  { id: 'reservations', label: 'Reservations', icon: CalendarCheck },
  { id: 'menu', label: 'Menu & Specials', icon: UtensilsCrossed },
  { id: 'offers', label: 'Offers & Banner', icon: Megaphone },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'hours', label: 'Opening Hours', icon: Clock },
  { id: 'reviews', label: 'Reviews & Feedback', icon: Star },
  { id: 'settings', label: 'Info, Map & Socials', icon: Settings },
  { id: 'inquiries', label: 'Inquiries', icon: Inbox },
];

export function AdminDashboard({ onClose }: AdminDashboardProps) {
  const {
    user,
    authReady,
    isAdmin,
    signInAsAdmin,
    signOutAdmin,
    reservations,
    contactMessages,
    usingSeededMenu,
    seedInitialCatalogToDatabase,
  } = useRestaurantData();

  const [activeTab, setActiveTab] = useState<AdminTab>('reservations');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const handleLogin = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInAsAdmin();
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Sign-in was cancelled or blocked. Please allow the Google sign-in popup.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSeedDatabase = async () => {
    setSeeding(true);
    try {
      await seedInitialCatalogToDatabase();
    } finally {
      setSeeding(false);
    }
  };

  const pendingReservationsCount = reservations.filter(
    (r) => r.status === 'pending'
  ).length;
  const newInquiriesCount = contactMessages.filter(
    (m) => m.status === 'new'
  ).length;

  return (
    <div
      data-testid="admin-dashboard-view"
      className="min-h-screen bg-[#F8F5ED] text-[#242424]"
    >
      {/* Forest Green & Gold Header */}
      <header className="sticky top-0 z-30 border-b border-[#E6DEC8] bg-[#123D32] text-white">
        <div className="h-[3px] w-full bg-[#C6A15B]" aria-hidden="true" />
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 py-4">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[#C6A15B]/50 bg-[#0C2B23] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#E8D2A3] hover:bg-[#C6A15B] hover:text-[#123D32] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Website</span>
            </button>
            <div>
              <h1 className="font-serif text-lg sm:text-xl font-semibold text-white">
                Olive Garden Admin Portal
              </h1>
              <p className="hidden sm:block text-xs text-[#E8D2A3]/85">
                Protected restaurant management workspace
              </p>
            </div>
          </div>

          {user && (
            <div className="flex items-center gap-3">
              <span className="hidden md:inline text-xs font-medium text-[#E8D2A3]">
                {user.email}
              </span>
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 sm:px-8 py-8 sm:py-12">
        {!authReady ? (
          <div className="mx-auto max-w-md rounded border border-[#E6DEC8] bg-white p-8 text-center">
            <p className="text-sm font-semibold text-[#123D32]">
              Verifying administrator session…
            </p>
          </div>
        ) : !user ? (
          /* Protected Sign-In Gate */
          <div className="mx-auto max-w-lg rounded border border-[#E6DEC8] bg-white p-8 sm:p-10 text-center shadow-[0_12px_32px_rgba(18,61,50,0.06)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#123D32] text-[#C6A15B]">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-[#123D32]">
              Authorized Admin Sign-In
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#242424]/80">
              Sign in with your authorized restaurant administrator Google account to manage menu items, reservations, gallery photos, special offers, opening hours, and Google Review settings.
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-5 rounded border border-[#C6A15B] bg-[#F8F5ED] px-4 py-3 text-xs font-semibold text-[#123D32]"
              >
                {authError}
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleLogin()}
              disabled={signingIn}
              data-testid="admin-google-signin-btn"
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded bg-[#123D32] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0C2B23] disabled:opacity-60"
            >
              <span>
                {signingIn ? 'Opening Google Sign-In…' : 'Sign In with Google'}
              </span>
            </button>

            <p className="mt-4 text-xs text-[#8C6A2B]">
              Protected by Firebase Authentication and Firestore Security Rules.
            </p>
          </div>
        ) : !isAdmin ? (
          /* Signed in, but not authorized as Admin */
          <div className="mx-auto max-w-lg rounded border border-[#E6DEC8] bg-white p-8 sm:p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F8F5ED] text-[#123D32] border border-[#C6A15B]">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-[#123D32]">
              Administrator Access Required
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#242424]/80">
              The signed-in account (<strong>{user.email}</strong>) is not authorized as an administrator for Olive Garden Restaurant. Please sign out and sign in with the restaurant owner’s verified Google account.
            </p>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded bg-[#123D32] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0C2B23]"
            >
              Sign Out
            </button>
          </div>
        ) : (
          /* Authenticated Admin Workspace */
          <div className="space-y-6">
            {usingSeededMenu && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded border border-[#C6A15B]/55 bg-white p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <Database className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6A2B]" />
                  <div>
                    <p className="text-sm font-bold text-[#123D32]">
                      Initialize Restaurant Catalog in Firestore
                    </p>
                    <p className="text-xs text-[#242424]/75">
                      Your database is connected. Click once to save the menu categories, dishes, gallery photos, and settings into Firestore so you can customize rates and details permanently.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleSeedDatabase()}
                  disabled={seeding}
                  className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded bg-[#123D32] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#0C2B23] disabled:opacity-60"
                >
                  {seeding ? 'Saving Catalog…' : 'Save Starter Data to Database'}
                </button>
              </div>
            )}

            {/* Tab Navigation */}
            <nav
              aria-label="Admin dashboard sections"
              className="flex items-center gap-2 overflow-x-auto pb-1"
            >
              {ADMIN_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                const badge =
                  tab.id === 'reservations' && pendingReservationsCount > 0
                    ? pendingReservationsCount
                    : tab.id === 'inquiries' && newInquiriesCount > 0
                    ? newInquiriesCount
                    : null;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#123D32] text-white'
                        : 'border border-[#E6DEC8] bg-white text-[#123D32] hover:border-[#C6A15B]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${active ? 'text-[#C6A15B]' : 'text-[#8C6A2B]'}`}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                    {badge !== null && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                          active
                            ? 'bg-[#C6A15B] text-[#123D32]'
                            : 'bg-[#123D32] text-white'
                        }`}
                      >
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Active Panel */}
            <div className="animate-tab-in">
              {activeTab === 'reservations' && <AdminReservationsPanel />}
              {activeTab === 'menu' && <AdminMenuPanel />}
              {activeTab === 'offers' && <AdminOffersAndBannerPanel />}
              {activeTab === 'gallery' && <AdminGalleryPanel />}
              {activeTab === 'hours' && <AdminOpeningHoursPanel />}
              {activeTab === 'reviews' && <AdminReviewsAndFeedbackPanel />}
              {activeTab === 'settings' && <AdminInfoAndSocialsPanel />}
              {activeTab === 'inquiries' && <AdminInquiriesPanel />}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
