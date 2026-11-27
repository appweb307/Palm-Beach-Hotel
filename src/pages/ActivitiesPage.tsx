import React from 'react';
import {Check, ArrowRight} from 'lucide-react';
import {EXPERIENCES} from '../data/experiences.ts';
import {buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Link} from '../lib/router.tsx';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {MediaImage} from '../components/MediaImage.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

export function ActivitiesPage() {
  const hotelServices = EXPERIENCES.filter((e) => e.providerType === 'hotel-service');
  const independentActivities = EXPERIENCES.filter((e) => e.providerType === 'independent-local');

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Activities & Experiences', path: '/activities'},
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
            Hotel Leisure &amp; Coastal Discovery
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
            Activities &amp; Coastal Experiences
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl">
            Distinguishing clearly between facilities provided inside Palm Beach Hotel and independent coastal activities across Visakhapatnam’s beaches, parks, and heritage sites.
          </p>
        </div>
      </section>

      {/* Hotel-Provided Facilities */}
      <section className="py-14 lg:py-16 border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8863B]">
              Section 01 · Provided by Palm Beach Hotel
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B253A]">
              On-Property Relaxation, Wellness &amp; Travel Desk Assistance
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {hotelServices.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#EFECE4]">
                  <MediaImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-medium text-[#0E4D7A]">{item.providerLabel}</span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0B253A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-[#EFECE4] space-y-1.5 text-xs text-[#243B53]">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0F7A6E]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Independent Local Visakhapatnam Experiences */}
      <section className="py-14 lg:py-16 bg-[#F3EFE7]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8863B]">
              Section 02 · Independent Local Visakhapatnam Activities
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B253A]">
              Coastal Walks, Local Food &amp; City Sightseeing
            </h2>
            <p className="mt-2 text-sm text-[#4A5568]">
              The activities below take place in public Visakhapatnam locations and independently operated attractions outside the hotel premises.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {independentActivities.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#EFECE4]">
                  <MediaImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-medium text-[#52606D]">{item.providerLabel}</span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0B253A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-[#EFECE4] space-y-1.5 text-xs text-[#243B53]">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0E4D7A]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              to="/attractions"
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0E4D7A] hover:bg-[#082F4D] text-white text-sm font-semibold"
            >
              <span>View 13 Nearby Tourist Attractions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-sm font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
