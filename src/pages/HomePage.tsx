import React from 'react';
import {
  ArrowRight,
  MapPin,
  Mail,
  Waves,
  Utensils,
  Wifi,
  Dumbbell,
  Car,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import {HOTEL_INFO, buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {ROOM_CATEGORIES} from '../data/rooms.ts';
import {ATTRACTIONS} from '../data/attractions.ts';
import {GALLERY_ITEMS} from '../data/gallery.ts';
import {Link} from '../lib/router.tsx';
import {MediaImage} from '../components/MediaImage.tsx';
import {RoomCard} from '../components/RoomCard.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

export function HomePage() {
  const featuredRooms = [
    ROOM_CATEGORIES[1], // AC Deluxe Room
    ROOM_CATEGORIES[3], // AC Family Room
    ROOM_CATEGORIES[5], // AC Suites Loft Room
  ];

  const featuredAttractions = ATTRACTIONS.filter((a) =>
    ['vuda-park', 'rk-beach', 'ins-kursura', 'kailasagiri', 'rushikonda-beach', 'tenneti-park'].includes(
      a.id,
    ),
  );

  const previewGallery = [
    GALLERY_ITEMS[0],
    GALLERY_ITEMS[1],
    GALLERY_ITEMS[2],
    GALLERY_ITEMS.find((g) => g.id === 'ac-suites-loft-room-3') || GALLERY_ITEMS[5],
    GALLERY_ITEMS.find((g) => g.id === 'ac-suites-room-1') || GALLERY_ITEMS[6],
    GALLERY_ITEMS.find((g) => g.id === 'ac-deluxe-room-1') || GALLERY_ITEMS[7],
  ];

  const homeAmenities = [
    {
      icon: Waves,
      title: 'Outdoor Swimming Pool & Splash Pool',
      text: 'Palm-framed coastal swimming pool and dedicated children’s splash area overlooking manicured gardens.',
    },
    {
      icon: Utensils,
      title: 'Sea-View & Multi-Cuisine Dining',
      text: 'Open-air coastal terrace and indoor dining serving Coastal Andhra, Indian, and Continental dishes.',
    },
    {
      icon: Wifi,
      title: 'Complimentary High-Speed Wi-Fi',
      text: 'Reliable wireless access across all rooms, private cottages, lobby areas, and business spaces.',
    },
    {
      icon: Dumbbell,
      title: 'Fitness Centre, Spa & Jacuzzi',
      text: 'Air-conditioned gymnasium paired with spa therapies, steam room, and relaxing Jacuzzi facilities.',
    },
    {
      icon: Car,
      title: 'Private On-Site Parking',
      text: 'Dedicated complimentary guest parking directly inside the Beach Road hotel premises.',
    },
    {
      icon: Clock,
      title: '24-Hour Front Desk & Travel Assistance',
      text: 'Round-the-clock check-in support, concierge desk, laundry service, and local sightseeing guidance.',
    },
  ];

  return (
    <div>
      {/* B. Hero Section */}
      <section className="relative min-h-[540px] lg:min-h-[640px] flex items-end overflow-hidden bg-[#0B253A]">
        <div className="absolute inset-0">
          <MediaImage
            src={HOTEL_INFO.images.heroExterior}
            alt="Palm Beach Hotel Visakhapatnam beachfront exterior along Beach Road overlooking the Bay of Bengal"
            priority
            width={1600}
            height={900}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#061826]/90 via-[#08253C]/55 to-[#08253C]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-[#E9D8B4] tracking-wide">
              {HOTEL_INFO.category} · Beach Road Near VUDA Park · {HOTEL_INFO.ratingScore}/{HOTEL_INFO.ratingScale} ({HOTEL_INFO.reviewCountLabel})
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] tracking-tight">
              Experience Coastal Luxury at Palm Beach Hotel, Visakhapatnam
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#E2E8F0] leading-relaxed max-w-2xl">
              Discover relaxing stays, warm hospitality, elegant accommodation and the beauty of Visakhapatnam&apos;s coastline.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/rooms"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-[#0B253A] hover:bg-[#F3EFE7] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Booking</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* C. Hotel Introduction */}
      <section className="py-16 lg:py-20 bg-[#FAF9F6] border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8863B]">
                Beach Road · Visakhapatnam 530017
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B253A] leading-tight">
                A Serene Bay of Bengal Retreat Near VUDA Park &amp; RK Beach
              </h2>
              <p className="mt-4 text-base text-[#334E68] leading-relaxed">
                Positioned at 505 Beach Road in Kirlampudi Layout, Pandurangapuram, Palm Beach Hotel welcomes leisure families, corporate travellers, and weekend coastal guests to one of Visakhapatnam&apos;s finest seaside addresses. With VMRDA VUDA Park right next door and Ramakrishna Beach just a short coastal ride south, every stay balances calm garden lawns with effortless access to the city.
              </p>
              <p className="mt-4 text-base text-[#334E68] leading-relaxed">
                Choose from six distinct room and private cottage categories—from practical Non-AC and AC Deluxe rooms to family layouts and our Private Pool Loft Suite—supported by sea-view multi-cuisine dining, an outdoor swimming pool, wellness spa facilities, and attentive 24-hour reception.
              </p>
              <div className="mt-6 flex flex-wrap gap-6 pt-6 border-t border-[#E4DFD5]">
                <div>
                  <span className="block text-2xl font-serif font-semibold text-[#0B253A] tabular-nums">
                    6 Categories
                  </span>
                  <span className="text-xs text-[#52606D]">Rooms &amp; Private Cottages</span>
                </div>
                <div>
                  <span className="block text-2xl font-serif font-semibold text-[#0B253A] tabular-nums">
                    ₹5,000+
                  </span>
                  <span className="text-xs text-[#52606D]">Verified Nightly Tariffs</span>
                </div>
                <div>
                  <span className="block text-2xl font-serif font-semibold text-[#0B253A] tabular-nums">
                    2–3 Min Walk
                  </span>
                  <span className="text-xs text-[#52606D]">To VUDA Park Coastal Promenade</span>
                </div>
              </div>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E4D7A] hover:text-[#082F4D]"
                >
                  <span>Read our hotel story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#EFECE4]">
                <MediaImage
                  src={HOTEL_INFO.images.poolAndLawn}
                  alt="Palm-lined outdoor swimming pool and sea-breeze garden lawn at Palm Beach Hotel"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#EFECE4] mt-6">
                <MediaImage
                  src={HOTEL_INFO.images.seaViewDining}
                  alt="Sea-view dining terrace overlooking the Bay of Bengal at dusk"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Featured Rooms */}
      <section className="py-16 lg:py-20 bg-[#F3EFE7]/60 border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8863B]">
                Rooms &amp; Private Cottages
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B253A]">
                Featured Accommodations &amp; Tariffs
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4A5568] max-w-2xl">
                Transparent published tariffs starting from ₹5,000 / night with meal inclusions clearly noted per category.
              </p>
            </div>
            <Link
              to="/rooms"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0E4D7A] hover:bg-[#082F4D] text-white text-xs font-semibold transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>View All 6 Room Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-white border border-[#E4DFD5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#334E68] space-y-1">
              <p className="font-semibold text-[#0B253A]">Reservation Guidelines</p>
              <p>
                Booking will not be confirmed without advance payment. Same-day room availability cannot be guaranteed.
              </p>
            </div>
            <Link
              to="/rooms"
              className="text-xs font-semibold text-[#0E4D7A] hover:underline whitespace-nowrap shrink-0"
            >
              Compare All Tariffs →
            </Link>
          </div>
        </div>
      </section>

      {/* E. Amenities */}
      <section className="py-16 lg:py-20 bg-[#FAF9F6] border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8863B]">
                On-Property Comforts
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B253A]">
                Verified Hotel Amenities &amp; Services
              </h2>
            </div>
            <Link
              to="/amenities"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4D7A] hover:text-[#082F4D]"
            >
              <span>Explore all amenities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeAmenities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-[#E4DFD5] rounded-2xl p-6 flex flex-col"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F3EFE7] text-[#0E4D7A] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#0B253A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. Nearby Attractions */}
      <section className="py-16 lg:py-20 bg-[#0B253A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
                Explore Visakhapatnam
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-white">
                Nearby Beaches, Parks &amp; Coastal Landmarks
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#CBD5E1] max-w-2xl">
                Approximate distances and estimated drive times from Palm Beach Hotel along Beach Road.
              </p>
            </div>
            <Link
              to="/attractions"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/25 hover:bg-white/10 text-white text-xs font-semibold transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>All 13 Vizag Attractions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredAttractions.map((place) => (
              <article
                key={place.id}
                className="bg-[#10324E] border border-white/10 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#082033]">
                  <MediaImage
                    src={place.image}
                    alt={place.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-[#E9D8B4] tabular-nums">
                    <span>{place.distanceApprox}</span>
                    <span aria-hidden="true">·</span>
                    <span>{place.travelTimeApprox}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-white">
                    {place.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed flex-1">
                    {place.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <a
                      href={place.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9D8B4] hover:text-white"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G. Guest Experience (No fabricated testimonials) */}
      <section className="py-16 lg:py-20 bg-[#FAF9F6] border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8863B]">
                The Guest Experience
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B253A]">
                Rated {HOTEL_INFO.ratingScore}/{HOTEL_INFO.ratingScale} Across {HOTEL_INFO.reviewCountLabel}
              </h2>
              <p className="mt-4 text-base text-[#334E68] leading-relaxed">
                Hospitality at Palm Beach Hotel centres on quiet coastal ease: waking up beside the Bay of Bengal, stepping out directly toward VUDA Park, dining under open skies, and returning to spacious rooms or private cottage gardens.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  'Direct WhatsApp Booking & responsive reservation desk support',
                  'Options for Non-AC stays, AC Family Rooms, and Private Pool Loft Suites',
                  'Meal-inclusive tariffs clearly outlined before you confirm',
                  'On-site banquet lawns and business centre for Visakhapatnam gatherings',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-[#243B53]">
                    <CheckCircle2 className="w-4 h-4 text-[#0E4D7A] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6">
                <span className="text-xs font-semibold text-[#B8863B]">Leisure &amp; Families</span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B253A]">
                  Coastal Family Holidays
                </h3>
                <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">
                  With an outdoor pool, children’s splash pool, green lawns, and walking-distance access to VUDA Park and RK Beach, families enjoy effortless days without long city commutes.
                </p>
              </div>
              <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6">
                <span className="text-xs font-semibold text-[#B8863B]">Corporate &amp; Events</span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B253A]">
                  Business &amp; Coastal Gatherings
                </h3>
                <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">
                  High-speed Wi-Fi, an air-conditioned gym, indoor banquet halls, and private parking make Palm Beach Hotel practical for business visitors and celebrations alike.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Gallery Preview */}
      <section className="py-16 lg:py-20 bg-[#F3EFE7]/60 border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8863B]">
                Visual Tour
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B253A]">
                Property, Rooms &amp; Coastline Gallery
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4D7A] hover:text-[#082F4D]"
            >
              <span>Open Full Photo Gallery ({GALLERY_ITEMS.length} Photos)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {previewGallery.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#E4DFD5]"
              >
                <MediaImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 via-black/30 to-transparent">
                  <span className="block text-xs font-medium text-white truncate">
                    {item.title}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* I. Location & Direct Contact */}
      <section className="py-16 lg:py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8863B]">
                Location &amp; Reservations
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B253A]">
                Visit Us on Beach Road, Visakhapatnam
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#334E68] leading-relaxed">
                {HOTEL_INFO.address.full}
              </p>

              <div className="mt-6 space-y-3 text-sm text-[#243B53]">
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#0E4D7A] shrink-0 mt-1" />
                  <a
                    href={`mailto:${HOTEL_INFO.email}`}
                    className="hover:text-[#0E4D7A] hover:underline break-all"
                  >
                    {HOTEL_INFO.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0E4D7A] shrink-0 mt-1" />
                  <span>Directly adjacent to VMRDA VUDA Park along Beach Road</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-sm font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href={HOTEL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#D4C5A9] hover:bg-[#F3EFE7] text-[#0B253A] text-sm font-semibold transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Google Maps Directions</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[320px] bg-[#E8EEF2] relative">
              <iframe
                title="Palm Beach Hotel Visakhapatnam Map"
                src={`https://maps.google.com/maps?q=${HOTEL_INFO.mapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full min-h-[320px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
