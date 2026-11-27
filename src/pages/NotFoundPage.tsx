import React from 'react';
import {ArrowLeft} from 'lucide-react';
import {Link} from '../lib/router.tsx';
import {buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {WhatsAppIcon} from '../components/Icons.tsx';

export function NotFoundPage() {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8863B]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-semibold text-[#0B253A]">
          This Coastline Path Doesn&apos;t Exist
        </h1>
        <p className="mt-4 text-base text-[#4A5568] leading-relaxed">
          The page you requested may have moved or been typed incorrectly. Explore our rooms, Beach Road attractions, or reach our reservation desk directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="min-h-[46px] inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0E4D7A] hover:bg-[#082F4D] text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/rooms"
            className="min-h-[46px] inline-flex items-center px-5 py-3 rounded-lg border border-[#D4C5A9] hover:bg-[#F3EFE7] text-[#0B253A] text-sm font-semibold"
          >
            Explore Rooms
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
  );
}
