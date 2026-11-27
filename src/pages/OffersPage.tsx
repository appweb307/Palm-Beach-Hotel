import React from 'react';
import {Check, ArrowRight} from 'lucide-react';
import {STAY_OFFERS} from '../data/experiences.ts';
import {buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Link} from '../lib/router.tsx';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {MediaImage} from '../components/MediaImage.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

export function OffersPage() {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Offers & Meal Plans', path: '/offers'},
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
            Published Meal-Inclusive Packages
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
            Stay Offers &amp; Direct Booking Plans
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl">
            Every tariff tier at Palm Beach Hotel includes curated daily meal plans—from Bed &amp; Breakfast stays to All-Meals Private Pool Loft Retreats—with transparent rates and direct WhatsApp reservation assistance.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {STAY_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-[#EFECE4]">
                <MediaImage
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#B8863B]">{offer.subtitle}</span>
                    <span className="text-sm font-semibold text-[#0E4D7A] tabular-nums">
                      {offer.startingTariff}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B253A]">
                    {offer.title}
                  </h2>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#334E68]">
                    {offer.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#0F7A6E] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-[#52606D] leading-relaxed">{offer.notes}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#EFECE4] flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppBookingUrl(offer.roomNames.join(' / '))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-xs sm:text-sm font-semibold"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp Booking</span>
                  </a>
                  <Link
                    to="/rooms"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#F3EFE7] hover:bg-[#E7E0D3] text-[#0B253A] text-xs sm:text-sm font-semibold"
                  >
                    <span>Explore Included Rooms</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
