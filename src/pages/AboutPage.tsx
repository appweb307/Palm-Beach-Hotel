import React from 'react';
import {ArrowRight, MapPin, CheckCircle2} from 'lucide-react';
import {HOTEL_INFO, buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Link} from '../lib/router.tsx';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {MediaImage} from '../components/MediaImage.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

export function AboutPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'About the Hotel', path: '/about'},
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
            {HOTEL_INFO.category} · Beach Road, Visakhapatnam
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white max-w-3xl leading-tight">
            Discover Palm Beach Hotel – A Coastal Stay in Visakhapatnam
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            Set beside the Bay of Bengal along Beach Road near VUDA Park, Palm Beach Hotel offers calm coastal accommodation, welcoming hospitality, and direct access to Vizag’s shoreline.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#EFECE4]">
              <MediaImage
                src={HOTEL_INFO.images.heroExterior}
                alt="Palm Beach Hotel Visakhapatnam coastal building and garden lawns along Beach Road"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4 text-base text-[#334E68] leading-relaxed">
            <h2 className="font-serif text-3xl font-semibold text-[#0B253A]">
              Where Visakhapatnam’s Coastline Meets Calm Hospitality
            </h2>
            <p>
              Visakhapatnam—affectionately known as Vizag—is defined by the curve where the Eastern Ghats hills descend toward the Bay of Bengal. Few stretches capture that coastal character better than Beach Road in Chinna Waltair and Pandurangapuram, where morning walkers gather beneath tall palms and sea breezes cool the avenues throughout the evening.
            </p>
            <p>
              Positioned at 505, Beach Road near VMRDA VUDA Park in Kirlampudi Layout, Palm Beach Hotel places guests right inside this prized seaside corridor. Instead of navigating dense commercial junctions before reaching the water, guests step out directly toward landscaped coastal parks, sunrise viewpoints, and the continuous promenade linking VUDA Park to Ramakrishna Beach.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F3EFE7]/60 border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B253A]">
              Designed for Leisure, Families &amp; Business Travellers
            </h2>
            <p className="mt-3 text-base text-[#4A5568] leading-relaxed">
              Every stay at Palm Beach Hotel is shaped around unhurried comfort, straightforward service, and practical convenience across six distinct room and private cottage categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E4DFD5] rounded-2xl p-7">
              <h3 className="font-serif text-2xl font-semibold text-[#0B253A]">
                Accommodation Overview
              </h3>
              <p className="mt-3 text-sm text-[#4A5568] leading-relaxed">
                Guests can choose from Non-AC Rooms, AC Deluxe Rooms, AC Double Rooms, AC Family Rooms, Private Cottage AC Suites, and the flagship AC Suites Loft Room with a private swimming pool and two king-size beds. Every stay includes complimentary Wi-Fi and structured meal plans matched to the room category.
              </p>
            </div>

            <div className="bg-white border border-[#E4DFD5] rounded-2xl p-7">
              <h3 className="font-serif text-2xl font-semibold text-[#0B253A]">
                Dining &amp; Coastal Facilities
              </h3>
              <p className="mt-3 text-sm text-[#4A5568] leading-relaxed">
                From fresh morning breakfasts before a day out at Kailasagiri to open-air sea-view dinners after dusk, our dining spaces serve Coastal Andhra favourites alongside Indian and Continental cuisine. On-site facilities also include an outdoor swimming pool, kids’ splash pool, fitness room, spa, and private parking.
              </p>
            </div>

            <div className="bg-white border border-[#E4DFD5] rounded-2xl p-7">
              <h3 className="font-serif text-2xl font-semibold text-[#0B253A]">
                Local Culture &amp; Sightseeing Access
              </h3>
              <p className="mt-3 text-sm text-[#4A5568] leading-relaxed">
                Stay minutes from Visakhapatnam’s cultural landmarks—including Visakha Museum, INS Kursura Submarine Museum, Matsyadarshini Aquarium, and Sri Kali Temple—while enjoying easy coastal highway drives north to Rushikonda Beach and Thotlakonda Buddhist Complex.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-3xl font-semibold text-[#0B253A]">
              Why Guests Choose Palm Beach Hotel in Visakhapatnam
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#334E68]">
              {[
                'Prime Beach Road location directly adjacent to VMRDA VUDA Park',
                'Rated 4.2/5 across 9.4K guest reviews for coastal setting and hospitality',
                'Six transparent room and private cottage options with clear tariffs',
                'Direct WhatsApp Booking and email desk support without third-party friction',
                'Outdoor pool, coastal lawns, banquet spaces, and complimentary private parking',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#0E4D7A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                to="/rooms"
                className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0E4D7A] hover:bg-[#082F4D] text-white text-sm font-semibold transition-colors"
              >
                <span>Browse Rooms &amp; Tariffs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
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
                <span>View Location</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#EFECE4]">
              <MediaImage
                src={HOTEL_INFO.images.poolAndLawn}
                alt="Swimming pool and manicured coastal lawns at Palm Beach Hotel Visakhapatnam"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
