import React, {useState} from 'react';
import {ChevronLeft, ChevronRight, ArrowRight, Users, Wind, Utensils, Eye} from 'lucide-react';
import type {RoomCategory} from '../data/rooms.ts';
import {buildWhatsAppBookingUrl} from '../data/hotel.ts';
import {Link} from '../lib/router.tsx';
import {MediaImage} from './MediaImage.tsx';
import {WhatsAppIcon} from './Icons.tsx';

export function RoomCard({room}: {room: RoomCategory}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = room.images.length;

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((i) => (i - 1 + total) % total);
  };

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((i) => (i + 1) % total);
  };

  return (
    <article className="group flex flex-col bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(11,37,58,0.08)]">
      <div className="relative aspect-[4/3] bg-[#F3EFE7] overflow-hidden">
        <Link to={`/rooms/${room.slug}`} className="block w-full h-full">
          <MediaImage
            src={room.images[activeIndex].src}
            alt={room.images[activeIndex].alt}
            width={1024}
            height={768}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous photo of ${room.name}`}
              className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-white/90 text-[#0B253A] shadow-sm hover:bg-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next photo of ${room.name}`}
              className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-white/90 text-[#0B253A] shadow-sm hover:bg-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#0B253A]/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
              {room.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  aria-label={`View photo ${idx + 1} of ${room.name}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#52606D]">
          <span>{room.occupancy}</span>
          <span aria-hidden="true">·</span>
          <span>{room.climateControl}</span>
          <span aria-hidden="true">·</span>
          <span>{room.viewType}</span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B253A] leading-snug">
          <Link to={`/rooms/${room.slug}`} className="hover:text-[#0E4D7A] transition-colors">
            {room.name}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed line-clamp-3">
          {room.summary}
        </p>

        <div className="mt-4 pt-4 border-t border-[#EFECE4] grid grid-cols-2 gap-y-2 gap-x-3 text-xs text-[#334E68]">
          <div className="flex items-center gap-1.5 min-w-0">
            <Users className="w-3.5 h-3.5 text-[#0E4D7A] shrink-0" />
            <span className="truncate">{room.occupancy}</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <Utensils className="w-3.5 h-3.5 text-[#0E4D7A] shrink-0" />
            <span className="truncate">{room.mealPlan}</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <Wind className="w-3.5 h-3.5 text-[#0E4D7A] shrink-0" />
            <span className="truncate">{room.climateControl}</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <Eye className="w-3.5 h-3.5 text-[#0E4D7A] shrink-0" />
            <span className="truncate">{room.viewType}</span>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#EFECE4]">
            <span className="text-xs text-[#52606D]">Tariff from</span>
            <div className="text-right">
              <span className="text-xl font-semibold text-[#0B253A] tabular-nums">
                {room.priceDisplay}
              </span>
              <span className="text-xs text-[#52606D] ml-1">/ night</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              to={`/rooms/${room.slug}`}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#0B253A] bg-[#F3EFE7] hover:bg-[#E7E0D3] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={buildWhatsAppBookingUrl(room.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#0F7A6E] hover:bg-[#0C645A] rounded-lg transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
