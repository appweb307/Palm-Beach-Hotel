import React from 'react';
import {ROOM_CATEGORIES} from '../data/rooms.ts';
import {Link} from '../lib/router.tsx';
import {Breadcrumbs} from '../components/Breadcrumbs.tsx';

export function SitemapPage() {
  const mainPages = [
    {label: 'Home', to: '/'},
    {label: 'About the Hotel', to: '/about'},
    {label: 'Rooms & Suites', to: '/rooms'},
    {label: 'Amenities & Facilities', to: '/amenities'},
    {label: 'Dining & Restaurants', to: '/dining'},
    {label: 'Activities & Experiences', to: '/activities'},
    {label: 'Nearby Tourist Attractions', to: '/attractions'},
    {label: 'Photo Gallery', to: '/gallery'},
    {label: 'Offers & Meal Plans', to: '/offers'},
    {label: 'Contact Us', to: '/contact'},
  ];

  const legalPages = [
    {label: 'Privacy Policy', to: '/privacy-policy'},
    {label: 'Terms & Conditions', to: '/terms-and-conditions'},
    {label: 'Cancellation Policy', to: '/cancellation-policy'},
    {label: 'HTML Sitemap', to: '/sitemap'},
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#0B253A] text-white py-12 lg:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              {name: 'Home', path: '/'},
              {name: 'Sitemap', path: '/sitemap'},
            ]}
          />
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-white">
            Website Sitemap
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#CBD5E1]">
            Complete directory of pages and room categories on Palm Beach Hotel, Visakhapatnam.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
              Hotel &amp; Destination
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#0E4D7A]">
              {mainPages.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className="hover:underline">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
              Room Detail Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#0E4D7A]">
              {ROOM_CATEGORIES.map((room) => (
                <li key={room.slug}>
                  <Link to={`/rooms/${room.slug}`} className="hover:underline">
                    {room.name} ({room.priceDisplay})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E4DFD5] rounded-2xl p-6">
            <h2 className="font-serif text-2xl font-semibold text-[#0B253A]">
              Policies &amp; Search XML
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#0E4D7A]">
              {legalPages.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className="hover:underline">
                    {p.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-[#EFECE4]">
                <a href="/sitemap.xml" className="hover:underline">
                  sitemap.xml (Search Engines)
                </a>
              </li>
              <li>
                <a href="/robots.txt" className="hover:underline">
                  robots.txt
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
