import React, {useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Users,
  Utensils,
  Wind,
  Eye,
  BedDouble,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
import {ROOM_CATEGORIES, getRoomBySlug} from '../data/rooms.ts';
import {HOTEL_INFO, buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Link} from '../lib/router.tsx';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {MediaImage} from '../components/MediaImage.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

export function RoomDetailPage({slug}: {slug: string}) {
  const room = getRoomBySlug(slug);
  const [activeImage, setActiveImage] = useState(0);

  if (!room) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-4xl font-semibold text-[#0B253A]">
          Room Category Not Found
        </h1>
        <p className="mt-3 text-base text-[#4A5568]">
          The requested room category could not be found. Browse all available room categories below.
        </p>
        <Link
          to="/rooms"
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0E4D7A] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Rooms</span>
        </Link>
      </div>
    );
  }

  const total = room.images.length;
  const safeIndex = activeImage % total;
  const otherRooms = ROOM_CATEGORIES.filter((r) => r.slug !== room.slug).slice(0, 3);

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Rooms & Suites', path: '/rooms'},
              {name: room.name, path: `/rooms/${room.slug}`},
            ]}
          />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#E9D8B4]">
                {room.occupancy} · {room.mealPlan} · {room.viewType}
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
                {room.name}
              </h1>
            </div>
            <div className="text-left md:text-right">
              <span className="block text-xs text-[#CBD5E1]">Published Tariff</span>
              <span className="font-serif text-3xl sm:text-4xl font-semibold text-white tabular-nums">
                {room.priceDisplay}
              </span>
              <span className="text-sm text-[#CBD5E1] ml-1">/ night</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Photo Gallery */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFECE4] border border-[#E4DFD5]">
                <MediaImage
                  src={room.images[safeIndex].src}
                  alt={room.images[safeIndex].alt}
                  priority
                  className="w-full h-full object-cover"
                />
                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveImage((i) => (i - 1 + total) % total)}
                      aria-label="Previous room photo"
                      className="absolute left-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/90 text-[#0B253A] shadow hover:bg-white"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveImage((i) => (i + 1) % total)}
                      aria-label="Next room photo"
                      className="absolute right-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/90 text-[#0B253A] shadow hover:bg-white"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-4 grid grid-cols-3 sm:grid-cols-5 gap-3">
                {room.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`Select photo ${idx + 1} of ${room.name}`}
                    className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                      idx === safeIndex
                        ? 'border-[#0E4D7A] ring-2 ring-[#0E4D7A]/20'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <MediaImage
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Room Specifications & Booking Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6 sm:p-7">
                <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
                  Room Overview &amp; Highlights
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#334E68] leading-relaxed">
                  {room.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#EFECE4] text-sm">
                  <div className="flex items-start gap-2.5">
                    <Users className="w-4 h-4 text-[#0E4D7A] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs text-[#52606D]">Occupancy</span>
                      <span className="font-semibold text-[#0B253A]">{room.occupancy}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Utensils className="w-4 h-4 text-[#0E4D7A] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs text-[#52606D]">Meal Plan</span>
                      <span className="font-semibold text-[#0B253A]">{room.mealPlan}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Wind className="w-4 h-4 text-[#0E4D7A] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs text-[#52606D]">Climate</span>
                      <span className="font-semibold text-[#0B253A]">{room.climateControl}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Eye className="w-4 h-4 text-[#0E4D7A] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs text-[#52606D]">Outlook</span>
                      <span className="font-semibold text-[#0B253A]">{room.viewType}</span>
                    </div>
                  </div>
                  <div className="col-span-2 flex items-start gap-2.5">
                    <BedDouble className="w-4 h-4 text-[#0E4D7A] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs text-[#52606D]">Configuration &amp; Suited For</span>
                      <span className="font-semibold text-[#0B253A]">
                        {room.beddingNote} · {room.suitedFor}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#EFECE4]">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#52606D]">
                    Included Room Facilities
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#243B53]">
                    {room.facilities.map((facility) => (
                      <li key={facility} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#0F7A6E] shrink-0" />
                        <span>{facility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#EFECE4] space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-[#52606D]">{room.taxNote}</span>
                  </div>
                  <a
                    href={buildWhatsAppBookingUrl(room.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-sm font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp Booking</span>
                  </a>
                  <Link
                    to="/contact"
                    className="w-full min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-[#D4C5A9] hover:bg-[#F3EFE7] text-[#0B253A] text-xs font-semibold transition-colors"
                  >
                    Send Email Enquiry Form
                  </Link>
                </div>
              </div>

              <div className="rounded-xl bg-[#F3EFE7] border border-[#DFD7C8] p-5 text-xs text-[#334E68] space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-[#0B253A]">
                  <AlertCircle className="w-4 h-4 text-[#B8863B]" />
                  <span>Reservation Policy Note</span>
                </div>
                <p>{HOTEL_INFO.reservationGuidelines[0]}</p>
                <p>{HOTEL_INFO.reservationGuidelines[1]}</p>
                <p>{HOTEL_INFO.reservationGuidelines[2]}</p>
              </div>
            </div>
          </div>

          {/* Explore Other Categories */}
          <div className="mt-16 pt-12 border-t border-[#E4DFD5]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B253A]">
                Explore Other Room Categories
              </h2>
              <Link to="/rooms" className="text-sm font-semibold text-[#0E4D7A] hover:underline">
                View All 6 Rooms →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherRooms.map((item) => (
                <Link
                  key={item.id}
                  to={`/rooms/${item.slug}`}
                  className="group bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="aspect-[16/10] bg-[#EFECE4] overflow-hidden">
                    <MediaImage
                      src={item.images[0].src}
                      alt={item.images[0].alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#52606D]">{item.occupancy} · {item.mealPlan}</p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B253A]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-[#0E4D7A] tabular-nums">
                      {item.priceDisplay} / night
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
