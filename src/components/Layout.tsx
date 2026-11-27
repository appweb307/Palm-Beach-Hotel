import React, {useState} from 'react';
import {
  Menu,
  X,
  Home,
  BedDouble,
  Compass,
  Mail,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import {HOTEL_INFO, buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Link, useRouter} from '../lib/router.tsx';
import {WhatsAppIcon} from './Icons.tsx';

const DESKTOP_NAV = [
  {label: 'Home', to: '/'},
  {label: 'About', to: '/about'},
  {label: 'Rooms', to: '/rooms'},
  {label: 'Amenities', to: '/amenities'},
  {label: 'Experiences', to: '/activities'},
  {label: 'Gallery', to: '/gallery'},
  {label: 'Contact', to: '/contact'},
];

const MOBILE_DRAWER_LINKS = [
  {label: 'Home', to: '/'},
  {label: 'About the Hotel', to: '/about'},
  {label: 'Rooms & Suites', to: '/rooms'},
  {label: 'Amenities & Facilities', to: '/amenities'},
  {label: 'Dining & Restaurants', to: '/dining'},
  {label: 'Activities & Experiences', to: '/activities'},
  {label: 'Nearby Tourist Attractions', to: '/attractions'},
  {label: 'Gallery', to: '/gallery'},
  {label: 'Offers & Packages', to: '/offers'},
  {label: 'Contact Us', to: '/contact'},
  {label: 'Privacy Policy', to: '/privacy-policy'},
  {label: 'Terms & Conditions', to: '/terms-and-conditions'},
  {label: 'Cancellation Policy', to: '/cancellation-policy'},
  {label: 'Sitemap', to: '/sitemap'},
];

export function Layout({children}: {children: React.ReactNode}) {
  const {pathname} = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#112233]">
      {/* Desktop & Mobile Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#0B253A] whitespace-nowrap shrink-0"
          >
            Palm Beach Hotel
          </Link>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#334E68]"
          >
            {DESKTOP_NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'text-[#0E4D7A] border-[#B8863B] font-semibold'
                      : 'border-transparent hover:text-[#0B253A] hover:border-[#D4C5A9]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp Booking</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#0B253A] hover:bg-[#EFECE4] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-[#0B253A]/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation Menu"
        >
          <div className="w-full max-w-xs bg-[#FAF9F6] h-full overflow-y-auto p-6 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-[#E4DFD5]">
              <span className="font-serif text-xl font-semibold text-[#0B253A]">
                Palm Beach Hotel
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#0B253A] hover:bg-[#EFECE4]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="mt-4 flex-1 space-y-1">
              {MOBILE_DRAWER_LINKS.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#0E4D7A] text-white'
                        : 'text-[#243B53] hover:bg-[#EFECE4]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 pt-4 border-t border-[#E4DFD5] space-y-3">
              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F7A6E] text-white text-sm font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
              <a
                href={`mailto:${HOTEL_INFO.email}`}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4C5A9] text-[#0B253A] text-xs font-medium px-3"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{HOTEL_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0B253A] text-[#E6E0D4] pt-14 pb-24 md:pb-12 border-t border-[#183C59]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-white">
                {HOTEL_INFO.name}
              </h2>
              <p className="mt-2 text-xs text-[#D4C5A9] font-medium">
                {HOTEL_INFO.category} · {HOTEL_INFO.ratingScore}/{HOTEL_INFO.ratingScale} ({HOTEL_INFO.reviewCountLabel})
              </p>
              <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed">
                {HOTEL_INFO.address.full}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-xs font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href={HOTEL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-lg border border-white/20 hover:bg-white/10 text-white text-xs font-medium transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-white">Stays &amp; Dining</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <Link to="/rooms" className="hover:text-white transition-colors">
                    Rooms &amp; Suites
                  </Link>
                </li>
                <li>
                  <Link to="/offers" className="hover:text-white transition-colors">
                    Stay Offers &amp; Meal Plans
                  </Link>
                </li>
                <li>
                  <Link to="/amenities" className="hover:text-white transition-colors">
                    Amenities &amp; Facilities
                  </Link>
                </li>
                <li>
                  <Link to="/dining" className="hover:text-white transition-colors">
                    Dining &amp; Restaurants
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-white transition-colors">
                    Photo Gallery
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-white">Explore Visakhapatnam</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About the Hotel
                  </Link>
                </li>
                <li>
                  <Link to="/activities" className="hover:text-white transition-colors">
                    Activities &amp; Experiences
                  </Link>
                </li>
                <li>
                  <Link to="/attractions" className="hover:text-white transition-colors">
                    Nearby Tourist Attractions
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact Reservation Desk
                  </Link>
                </li>
                <li>
                  <Link to="/sitemap" className="hover:text-white transition-colors">
                    HTML Sitemap
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-white">Reservations &amp; Policies</h3>
              <div className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
                <div>
                  <span className="block text-xs text-[#94A3B8]">Reservation Email</span>
                  <a
                    href={`mailto:${HOTEL_INFO.email}`}
                    className="text-white hover:underline break-all"
                  >
                    {HOTEL_INFO.email}
                  </a>
                </div>
                <ul className="pt-2 space-y-2 text-sm">
                  <li>
                    <Link to="/privacy-policy" className="hover:text-white transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                      Terms &amp; Conditions
                    </Link>
                  </li>
                  <li>
                    <Link to="/cancellation-policy" className="hover:text-white transition-colors">
                      Cancellation Policy
                    </Link>
                  </li>
                  <li>
                    <a href="/sitemap.xml" className="hover:text-white transition-colors">
                      XML Sitemap
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <p>
              © {new Date().getFullYear()} {HOTEL_INFO.fullTitle}. All rights reserved.
            </p>
            <p>
              Booking requires advance payment · Same-day availability cannot be guaranteed.
            </p>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp Booking Action (bottom-left so Tawk.to bottom-right never overlaps) */}
      <a
        href={buildWhatsAppBookingUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Booking"
        className="hidden md:inline-flex fixed bottom-5 left-5 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-xs font-semibold shadow-lg shadow-[#0B253A]/20 transition-transform duration-150 hover:scale-[1.02]"
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>WhatsApp Booking</span>
      </a>

      {/* Mobile App Sticky Bottom Navigation Bar (keeps aggregate sticky surface well below 15%) */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-[#E4DFD5] h-14 px-2 grid grid-cols-5 items-center"
      >
        <Link
          to="/"
          className={`flex flex-col items-center justify-center min-h-[44px] text-[10px] font-medium ${
            pathname === '/' ? 'text-[#0E4D7A] font-semibold' : 'text-[#52606D]'
          }`}
        >
          <Home className="w-4 h-4 mb-0.5" />
          <span>Home</span>
        </Link>
        <Link
          to="/rooms"
          className={`flex flex-col items-center justify-center min-h-[44px] text-[10px] font-medium ${
            pathname.startsWith('/rooms') ? 'text-[#0E4D7A] font-semibold' : 'text-[#52606D]'
          }`}
        >
          <BedDouble className="w-4 h-4 mb-0.5" />
          <span>Rooms</span>
        </Link>
        <a
          href={buildWhatsAppBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-h-[44px] mx-0.5 rounded-lg bg-[#0F7A6E] text-white text-[10px] font-semibold px-1"
        >
          <WhatsAppIcon className="w-4 h-4 mb-0.5" />
          <span className="truncate max-w-full">WhatsApp Booking</span>
        </a>
        <Link
          to="/attractions"
          className={`flex flex-col items-center justify-center min-h-[44px] text-[10px] font-medium ${
            pathname === '/attractions' ? 'text-[#0E4D7A] font-semibold' : 'text-[#52606D]'
          }`}
        >
          <Compass className="w-4 h-4 mb-0.5" />
          <span>Explore</span>
        </Link>
        <Link
          to="/contact"
          className={`flex flex-col items-center justify-center min-h-[44px] text-[10px] font-medium ${
            pathname === '/contact' ? 'text-[#0E4D7A] font-semibold' : 'text-[#52606D]'
          }`}
        >
          <Mail className="w-4 h-4 mb-0.5" />
          <span>Contact</span>
        </Link>
      </nav>
    </div>
  );
}
