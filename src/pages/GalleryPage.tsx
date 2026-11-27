import React, {useState} from 'react';
import {X, ArrowRight} from 'lucide-react';
import {GALLERY_ITEMS, type GalleryCategory, type GalleryItem} from '../data/gallery.ts';
import {Link} from '../lib/router.tsx';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';
import {MediaImage} from '../components/MediaImage.tsx';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Rooms & Suites',
  'Hotel Exterior & Pool',
  'Dining',
  'Beach Road & Coastline',
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const items =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === selectedCategory);

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Gallery', path: '/gallery'},
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D8B4]">
            Rooms, Grounds &amp; Bay of Bengal Views
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
            Palm Beach Hotel Photo Gallery
          </h1>
          <p className="mt-3 text-base text-[#CBD5E1] max-w-2xl">
            Explore all 20 room and cottage photographs alongside views of our Beach Road facade, swimming pool lawns, coastal dining terrace, and nearby shoreline.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="mb-8 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0E4D7A] text-white'
                      : 'bg-white border border-[#E4DFD5] text-[#334E68] hover:bg-[#F3EFE7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-[#E4DFD5] rounded-2xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE4] text-left cursor-zoom-in"
                >
                  <MediaImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </button>
                <figcaption className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block text-xs text-[#52606D]">{item.category}</span>
                    <span className="block text-sm font-semibold text-[#0B253A] truncate">
                      {item.title}
                    </span>
                  </div>
                  {item.roomSlug && (
                    <Link
                      to={`/rooms/${item.roomSlug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E4D7A] hover:underline shrink-0"
                    >
                      <span>Room</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#061826]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#0B253A]/80 text-white hover:bg-[#0B253A]"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] bg-[#0B253A]">
              <MediaImage
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div>
                <p className="text-xs text-[#52606D]">{lightboxItem.category}</p>
                <p className="font-serif text-xl font-semibold text-[#0B253A]">
                  {lightboxItem.title}
                </p>
              </div>
              {lightboxItem.roomSlug && (
                <Link
                  to={`/rooms/${lightboxItem.roomSlug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E4D7A] text-white text-xs font-semibold"
                >
                  <span>View Room Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
