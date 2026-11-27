import React, {useState} from 'react';
import {AlertCircle} from 'lucide-react';
import {ROOM_CATEGORIES} from '../data/rooms.ts';
import {HOTEL_INFO, buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {RoomCard} from '../components/RoomCard.tsx';
import {WhatsAppIcon} from '../components/Icons.tsx';

type FilterTab = 'all' | 'non-ac' | 'ac-room' | 'suite';

export function RoomsPage() {
  const [filter, setFilter] = useState<FilterTab>('all');

  const visibleRooms =
    filter === 'all'
      ? ROOM_CATEGORIES
      : ROOM_CATEGORIES.filter((room) => room.categoryType === filter);

  const tabs: {id: FilterTab; label: string}[] = [
    {id: 'all', label: 'All Categories (6)'},
    {id: 'non-ac', label: 'Non-AC Room'},
    {id: 'ac-room', label: 'AC Rooms'},
    {id: 'suite', label: 'Private Cottages & Suites'},
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Rooms & Suites', path: '/rooms'},
            ]}
          />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
                Accommodations &amp; Published Tariffs
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
                Rooms, Family Stays &amp; Private Cottages
              </h1>
              <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl">
                Browse all six verified accommodation categories at Palm Beach Hotel, Visakhapatnam—with transparent nightly tariffs, meal plans, and direct WhatsApp Booking.
              </p>
            </div>
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F7A6E] hover:bg-[#0C645A] text-white text-sm font-semibold transition-colors whitespace-nowrap self-start lg:self-auto"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Reservation Guidelines Banner */}
          <div className="mb-8 rounded-2xl bg-[#F3EFE7] border border-[#DFD7C8] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#B8863B] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#0B253A]">
                  Important Reservation Guidelines
                </h2>
                <ul className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-[#334E68]">
                  <li>1. {HOTEL_INFO.reservationGuidelines[0]}</li>
                  <li>2. {HOTEL_INFO.reservationGuidelines[1]}</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter room categories"
            className="mb-8 flex flex-wrap items-center gap-2"
          >
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0E4D7A] text-white'
                      : 'bg-white border border-[#E4DFD5] text-[#334E68] hover:bg-[#F3EFE7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Room Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          {/* Tariff Summary Table */}
          <div className="mt-14 bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E4DFD5]">
              <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
                Quick Tariff &amp; Meal Inclusion Overview
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F3EFE7] text-[#0B253A] text-xs font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3.5">Room Category</th>
                    <th className="px-6 py-3.5">Occupancy</th>
                    <th className="px-6 py-3.5">Meals Included</th>
                    <th className="px-6 py-3.5">View / Highlight</th>
                    <th className="px-6 py-3.5 text-right">Starting Tariff</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE4] text-[#334E68]">
                  {ROOM_CATEGORIES.map((room) => (
                    <tr key={room.id} className="hover:bg-[#FAF9F6]">
                      <td className="px-6 py-4 font-semibold text-[#0B253A]">{room.name}</td>
                      <td className="px-6 py-4 tabular-nums">{room.occupancy}</td>
                      <td className="px-6 py-4">{room.mealPlan}</td>
                      <td className="px-6 py-4">{room.viewType}</td>
                      <td className="px-6 py-4 text-right font-semibold text-[#0B253A] tabular-nums">
                        {room.priceDisplay} / night
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
