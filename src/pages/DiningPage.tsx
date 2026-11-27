import React from 'react';
import {Utensils, CheckCircle2, ArrowRight} from 'lucide-react';
import {DINING_HIGHLIGHTS} from '../data/amenities.ts';
import {ROOM_CATEGORIES} from '../data/rooms.ts';
import {buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Link} from '../lib/router.tsx';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {MediaImage} from '../components/MediaImage.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

export function DiningPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Dining & Restaurants', path: '/dining'},
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
            Coastal Culinary Hospitality
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
            Dining &amp; Sea-View Restaurants
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl">
            From breezy breakfasts beside the coastal lawns to twilight dinners overlooking the Bay of Bengal, dining at Palm Beach Hotel celebrates authentic Andhra and multi-cuisine flavours.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16 border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {DINING_HIGHLIGHTS.map((item, idx) => (
            <article
              key={item.title}
              className="bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className={`lg:col-span-6 aspect-[16/10] lg:aspect-auto ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <MediaImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B8863B]">
                  <Utensils className="w-4 h-4" />
                  <span>{item.timing}</span>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B253A]">
                  {item.title}
                </h2>
                <p className="mt-3 text-base text-[#334E68] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-[#F3EFE7]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="font-serif text-3xl font-semibold text-[#0B253A]">
              Meal Inclusions Across Room Categories
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4A5568]">
              Each accommodation tier at Palm Beach Hotel specifies its daily meal inclusion directly in the published nightly tariff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6">
              <span className="text-xs font-semibold text-[#0E4D7A]">Breakfast Included</span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0B253A]">
                Non-AC &amp; AC Deluxe
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#334E68]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F7A6E]" />
                  <span>Non-AC Room (₹5,000 / night)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F7A6E]" />
                  <span>AC Deluxe Room (₹7,500 + Tax / night)</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6">
              <span className="text-xs font-semibold text-[#0E4D7A]">Breakfast &amp; Lunch</span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0B253A]">
                AC Double &amp; AC Family
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#334E68]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F7A6E]" />
                  <span>AC Double Room (₹8,500 + Tax / night)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F7A6E]" />
                  <span>AC Family Room (₹10,000 + Tax / night)</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6">
              <span className="text-xs font-semibold text-[#0E4D7A]">Breakfast, Lunch &amp; Dinner</span>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0B253A]">
                AC Suites &amp; Loft Suite
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#334E68]">
                {ROOM_CATEGORIES.filter((r) => r.categoryType === 'suite').map((room) => (
                  <li key={room.id} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0F7A6E]" />
                    <span>
                      {room.name} ({room.priceDisplay} / night)
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-sm font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
            <Link
              to="/rooms"
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0E4D7A] hover:bg-[#082F4D] text-white text-sm font-semibold"
            >
              <span>Compare All Rooms</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
