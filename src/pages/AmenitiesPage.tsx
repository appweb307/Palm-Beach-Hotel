import React from 'react';
import {
  Waves,
  Utensils,
  Wifi,
  Dumbbell,
  Sparkles,
  Car,
  Clock,
  Briefcase,
  Shirt,
  Compass,
  Bell,
  ArrowRight,
} from 'lucide-react';
import {HOTEL_AMENITIES, type AmenityItem} from '../data/amenities.ts';
import {buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Link} from '../lib/router.tsx';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {MediaImage} from '../components/MediaImage.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

function AmenityIcon({name}: {name: AmenityItem['iconName']}) {
  const map = {
    waves: Waves,
    utensils: Utensils,
    wifi: Wifi,
    dumbbell: Dumbbell,
    sparkles: Sparkles,
    car: Car,
    clock: Clock,
    briefcase: Briefcase,
    shirt: Shirt,
    compass: Compass,
    bell: Bell,
  };
  const Icon = map[name];
  return <Icon className="w-5 h-5" />;
}

export function AmenitiesPage() {
  const featuredVisualAmenities = HOTEL_AMENITIES.filter((a) => Boolean(a.image));
  const serviceAmenities = HOTEL_AMENITIES.filter((a) => !a.image);

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Amenities & Facilities', path: '/amenities'},
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
            Verified Hotel Facilities
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
            Amenities &amp; Guest Services
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl">
            Every amenity listed below reflects verified on-property facilities at Palm Beach Hotel, Visakhapatnam—designed for relaxed coastal stays, families, and corporate visits.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16 border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-[#0B253A] mb-8">
            Signature On-Property Facilities
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {featuredVisualAmenities.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#EFECE4]">
                  {item.image && (
                    <MediaImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-medium text-[#B8863B]">{item.category}</span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0B253A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed flex-1">
                    {item.summary}
                  </p>
                  <p className="mt-4 pt-4 border-t border-[#EFECE4] text-xs font-medium text-[#0E4D7A]">
                    Guest Benefit: {item.benefit}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-[#F3EFE7]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-[#0B253A] mb-8">
            Wellness, Dining &amp; Everyday Convenience Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {serviceAmenities.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#E4DFD5] rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F3EFE7] text-[#0E4D7A] flex items-center justify-center shrink-0">
                  <AmenityIcon name={item.iconName} />
                </div>
                <div>
                  <span className="text-xs font-medium text-[#52606D]">{item.category}</span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B253A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{item.summary}</p>
                  <p className="mt-3 text-xs font-medium text-[#0E4D7A]">
                    Guest Benefit: {item.benefit}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#0B253A] text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Have a Specific Event, Dining or Stay Request?
              </h2>
              <p className="mt-2 text-sm text-[#CBD5E1] max-w-xl">
                Connect with our reservation team on WhatsApp or explore our Dining &amp; Rooms pages for tariff inclusions.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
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
                to="/dining"
                className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-semibold"
              >
                <span>Dining &amp; Restaurants</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
