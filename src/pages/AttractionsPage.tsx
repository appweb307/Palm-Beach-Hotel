import React from 'react';
import {MapPin, Clock, ArrowUpRight, Compass} from 'lucide-react';
import {ATTRACTIONS, type Attraction} from '../data/attractions.ts';
import {buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {MediaImage} from '../components/MediaImage.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

function AttractionCard({place}: {place: Attraction}) {
  return (
    <article className="bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden flex flex-col">
      <div className="aspect-[16/10] bg-[#EFECE4]">
        <MediaImage
          src={place.image}
          alt={place.imageAlt}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0E4D7A] tabular-nums">
          <span>{place.distanceApprox}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {place.travelTimeApprox}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B253A]">
          {place.name}
        </h3>
        <p className="mt-1 text-xs text-[#52606D] flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>{place.location}</span>
        </p>

        <p className="mt-3 text-sm text-[#334E68] leading-relaxed">{place.description}</p>

        <div className="mt-4 pt-4 border-t border-[#EFECE4] space-y-2 text-xs text-[#4A5568] flex-1">
          <p>
            <strong className="text-[#0B253A]">Importance:</strong> {place.importance}
          </p>
          <p>
            <strong className="text-[#0B253A]">Suggested Visit:</strong> {place.visitorExperience}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EFECE4]">
          <a
            href={place.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E4D7A] hover:text-[#082F4D]"
          >
            <Compass className="w-4 h-4" />
            <span>Get Google Maps Directions</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function AttractionsPage() {
  const nearbyList = ATTRACTIONS.filter((a) => a.zone === 'nearby');
  const longerDriveList = ATTRACTIONS.filter((a) => a.zone === 'coastal-drive');

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Nearby Tourist Attractions', path: '/attractions'},
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
            Visakhapatnam Coastal Travel Guide
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
            Tourist Attractions Around Palm Beach Hotel
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl">
            Approximate road distances and estimated travel times from Palm Beach Hotel on Beach Road (Near VUDA Park), grouped by immediate proximity and longer coastal drives.
          </p>
        </div>
      </section>

      {/* Immediate & Nearby (Under 4 km) */}
      <section className="py-14 lg:py-16 border-b border-[#E4DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8863B]">
              Group 01 · Immediate &amp; Short Beach Road Distance (~0.2 to 3.4 km)
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B253A]">
              Attractions Within Walking Distance or a 10-Minute Ride
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {nearbyList.map((place) => (
              <AttractionCard key={place.id} place={place} />
            ))}
          </div>
        </div>
      </section>

      {/* Longer Travel Drives (6 to 16 km) */}
      <section className="py-14 lg:py-16 bg-[#F3EFE7]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8863B]">
              Group 02 · Half-Day Coastal &amp; Hill Excursions (~6.4 to 16 km)
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B253A]">
              Destinations Requiring Longer Coastal or Ghat Drives
            </h2>
            <p className="mt-2 text-sm text-[#4A5568]">
              Note: Distances and travel times are approximate road estimates and vary depending on Visakhapatnam city or coastal highway traffic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {longerDriveList.map((place) => (
              <AttractionCard key={place.id} place={place} />
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#0B253A] text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Plan Your Beach Road Stay Today
              </h2>
              <p className="mt-2 text-sm text-[#CBD5E1] max-w-xl">
                Stay right beside VUDA Park and explore all 13 Visakhapatnam landmarks with ease.
              </p>
            </div>
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-sm font-semibold whitespace-nowrap self-start md:self-auto"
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
