import {HOTEL_INFO} from './hotel.ts';
import {ROOM_CATEGORIES, getRoomBySlug} from './rooms.ts';
import {GALLERY_ITEMS} from './gallery.ts';

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  breadcrumbs: {name: string; path: string}[];
  is404?: boolean;
}

export const STATIC_ROUTES: string[] = [
  '/',
  '/about',
  '/rooms',
  '/amenities',
  '/dining',
  '/activities',
  '/attractions',
  '/gallery',
  '/offers',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cancellation-policy',
  '/sitemap',
];

export const ALL_INDEXABLE_ROUTES: string[] = [
  ...STATIC_ROUTES,
  ...ROOM_CATEGORIES.map((r) => `/rooms/${r.slug}`),
];

export function resolveRouteSeo(pathname: string): RouteSeo {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath.startsWith('/rooms/')) {
    const slug = cleanPath.replace('/rooms/', '');
    const room = getRoomBySlug(slug);
    if (room) {
      return {
        path: `/rooms/${room.slug}`,
        title: `${room.name} (${room.priceDisplay}) | Palm Beach Hotel Visakhapatnam`,
        description: `${room.name} at Palm Beach Hotel, Visakhapatnam (${room.occupancy}). ${room.taxNote}. ${room.mealPlan}. Enquire and book via WhatsApp.`,
        keywords: `${room.name} Palm Beach Hotel Visakhapatnam, Beach Road hotel room Vizag, ${room.mealPlan}, hotel near RK Beach`,
        ogImage: room.images[0]?.src || HOTEL_INFO.images.heroExterior,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Rooms & Suites', path: '/rooms'},
          {name: room.name, path: `/rooms/${room.slug}`},
        ],
      };
    }
  }

  switch (cleanPath) {
    case '/':
      return {
        path: '/',
        title: 'Palm Beach Hotel Visakhapatnam | Beach Road Hotel & Room Booking',
        description:
          'Discover Palm Beach Hotel in Visakhapatnam near VUDA Park and RK Beach. Explore room categories, hotel amenities, dining and direct WhatsApp booking.',
        keywords:
          'Palm Beach Hotel Visakhapatnam, Palm Beach Hotel Vizag, 4 Star Hotel in Visakhapatnam, Hotel near RK Beach, Beach Road Hotel Visakhapatnam, Hotels near VUDA Park Vizag',
        ogImage: HOTEL_INFO.images.heroExterior,
        breadcrumbs: [{name: 'Home', path: '/'}],
      };
    case '/about':
      return {
        path: '/about',
        title: 'About Palm Beach Hotel Visakhapatnam | Coastal Stay on Beach Road',
        description:
          'Discover Palm Beach Hotel on Beach Road near VUDA Park, Visakhapatnam. Explore our coastal hospitality, Bay of Bengal surroundings, rooms, dining and local access.',
        keywords:
          'About Palm Beach Hotel Visakhapatnam, Beach Road hotel Vizag, 4 star coastal hotel Visakhapatnam, Bay of Bengal hotel',
        ogImage: HOTEL_INFO.images.heroExterior,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'About the Hotel', path: '/about'},
        ],
      };
    case '/rooms':
      return {
        path: '/rooms',
        title: 'Rooms, Cottages & Tariffs | Palm Beach Hotel Visakhapatnam',
        description:
          'Compare all 6 room and private cottage categories at Palm Beach Hotel Visakhapatnam from ₹5,000/night with meal inclusions and direct WhatsApp booking.',
        keywords:
          'Palm Beach Hotel room prices, Hotel Rooms in Visakhapatnam, Private Cottage Vizag, Family Hotel in Visakhapatnam',
        ogImage: '/images/rooms/loft-1.jpg',
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Rooms & Suites', path: '/rooms'},
        ],
      };
    case '/amenities':
      return {
        path: '/amenities',
        title: 'Amenities & Facilities | Palm Beach Hotel Visakhapatnam',
        description:
          'Explore verified amenities at Palm Beach Hotel Visakhapatnam: outdoor swimming pool, sea-view dining, free Wi-Fi, gym, spa, parking, banquets & 24-hour reception.',
        keywords:
          'Palm Beach Hotel amenities, hotel with swimming pool Visakhapatnam, Beach Road hotel facilities Vizag',
        ogImage: HOTEL_INFO.images.poolAndLawn,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Amenities & Facilities', path: '/amenities'},
        ],
      };
    case '/dining':
      return {
        path: '/dining',
        title: 'Dining & Restaurants | Palm Beach Hotel Visakhapatnam',
        description:
          'Experience sea-view open-air dining, coastal Andhra cuisine, and meal-inclusive room tariffs at Palm Beach Hotel on Beach Road, Visakhapatnam.',
        keywords:
          'Palm Beach Hotel restaurant Visakhapatnam, Beach Road sea view dining Vizag, coastal Andhra dining',
        ogImage: HOTEL_INFO.images.seaViewDining,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Dining & Restaurants', path: '/dining'},
        ],
      };
    case '/activities':
      return {
        path: '/activities',
        title: 'Activities & Coastal Experiences | Palm Beach Hotel Visakhapatnam',
        description:
          'Plan poolside leisure, spa wellness, Beach Road sunrise walks, Andhra food trails, and sightseeing tours from Palm Beach Hotel Visakhapatnam.',
        keywords:
          'Visakhapatnam coastal experiences, things to do near RK Beach, Beach Road sunrise walk Vizag',
        ogImage: HOTEL_INFO.images.rkBeachPromenade,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Activities & Experiences', path: '/activities'},
        ],
      };
    case '/attractions':
      return {
        path: '/attractions',
        title: 'Nearby Tourist Attractions in Visakhapatnam | Palm Beach Hotel Guide',
        description:
          'Distances, travel times & directions from Palm Beach Hotel to VUDA Park, RK Beach, INS Kursura Submarine Museum, Kailasagiri, Rushikonda & Yarada Beach.',
        keywords:
          'Hotel near RK Beach, Hotel near Submarine Museum Vizag, Hotels near VUDA Park Vizag, Visakhapatnam tourist places distance',
        ogImage: HOTEL_INFO.images.kailasagiriCoastline,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Nearby Tourist Attractions', path: '/attractions'},
        ],
      };
    case '/gallery':
      return {
        path: '/gallery',
        title: 'Photo Gallery | Rooms, Pool & Coastline – Palm Beach Hotel Vizag',
        description:
          'Browse verified room photographs, private cottage pools, dining terrace, swimming pool lawns, and Beach Road coastline views at Palm Beach Hotel Visakhapatnam.',
        keywords: 'Palm Beach Hotel photos, Vizag hotel gallery, Beach Road hotel images',
        ogImage: HOTEL_INFO.images.heroExterior,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Gallery', path: '/gallery'},
        ],
      };
    case '/offers':
      return {
        path: '/offers',
        title: 'Stay Packages & Meal-Inclusive Tariffs | Palm Beach Hotel Vizag',
        description:
          'View meal-inclusive room tariffs—Breakfast, Half-Board, and All-Meals Private Cottage packages—at Palm Beach Hotel, Visakhapatnam via direct WhatsApp booking.',
        keywords:
          'Palm Beach Hotel offers, Visakhapatnam family stay package, Vizag hotel meal inclusive tariff',
        ogImage: '/images/rooms/loft-3.jpg',
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Offers', path: '/offers'},
        ],
      };
    case '/contact':
      return {
        path: '/contact',
        title: 'Contact & WhatsApp Booking | Palm Beach Hotel Visakhapatnam',
        description:
          'Reach Palm Beach Hotel on Beach Road near VUDA Park, Visakhapatnam via WhatsApp Booking, email enquiry form, live chat, or Google Maps directions.',
        keywords:
          'Palm Beach Hotel Visakhapatnam contact, Beach Road 530017 hotel address, Vizag hotel WhatsApp booking',
        ogImage: HOTEL_INFO.images.heroExterior,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Contact Us', path: '/contact'},
        ],
      };
    case '/privacy-policy':
      return {
        path: '/privacy-policy',
        title: 'Privacy Policy | Palm Beach Hotel Visakhapatnam',
        description:
          'Read how Palm Beach Hotel, Visakhapatnam handles reservation enquiry details, email communication, live chat, and WhatsApp booking redirection.',
        keywords: 'Palm Beach Hotel privacy policy',
        ogImage: HOTEL_INFO.images.heroExterior,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Privacy Policy', path: '/privacy-policy'},
        ],
      };
    case '/terms-and-conditions':
      return {
        path: '/terms-and-conditions',
        title: 'Terms & Conditions | Palm Beach Hotel Visakhapatnam',
        description:
          'Review reservation confirmation rules, advance payment requirements, same-day availability terms, and guest stay policies at Palm Beach Hotel Visakhapatnam.',
        keywords: 'Palm Beach Hotel terms and conditions',
        ogImage: HOTEL_INFO.images.heroExterior,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Terms & Conditions', path: '/terms-and-conditions'},
        ],
      };
    case '/cancellation-policy':
      return {
        path: '/cancellation-policy',
        title: 'Cancellation Policy | Palm Beach Hotel Visakhapatnam',
        description:
          'Understand reservation modification and cancellation procedures for stays booked with Palm Beach Hotel, Visakhapatnam.',
        keywords: 'Palm Beach Hotel cancellation policy',
        ogImage: HOTEL_INFO.images.heroExterior,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Cancellation Policy', path: '/cancellation-policy'},
        ],
      };
    case '/sitemap':
      return {
        path: '/sitemap',
        title: 'Website Sitemap | Palm Beach Hotel Visakhapatnam',
        description:
          'Browse all pages, room categories, attractions guide, gallery, dining, and policy links on the official Palm Beach Hotel Visakhapatnam website.',
        keywords: 'Palm Beach Hotel sitemap',
        ogImage: HOTEL_INFO.images.heroExterior,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: 'Sitemap', path: '/sitemap'},
        ],
      };
    default:
      return {
        path: cleanPath,
        title: 'Page Not Found (404) | Palm Beach Hotel Visakhapatnam',
        description:
          'The page you requested could not be found on the Palm Beach Hotel, Visakhapatnam website.',
        keywords: 'Palm Beach Hotel Visakhapatnam',
        ogImage: HOTEL_INFO.images.heroExterior,
        breadcrumbs: [
          {name: 'Home', path: '/'},
          {name: '404 Not Found', path: cleanPath},
        ],
        is404: true,
      };
  }
}

export function buildStructuredData(seo: RouteSeo, origin: string): object[] {
  const baseUrl = origin.replace(/\/+$/, '');
  const fullUrl = `${baseUrl}${seo.path}`;

  const hotelEntity = {
    '@context': 'https://schema.org',
    '@type': ['Hotel', 'LodgingBusiness'],
    '@id': `${baseUrl}/#hotel`,
    name: HOTEL_INFO.name,
    description:
      '4-Star coastal hotel on Beach Road near VUDA Park and Ramakrishna Beach in Visakhapatnam, Andhra Pradesh, featuring rooms, private cottages, pool, and sea-view dining.',
    url: baseUrl,
    email: HOTEL_INFO.email,
    image: `${baseUrl}${HOTEL_INFO.images.heroExterior}`,
    hasMap: HOTEL_INFO.mapsUrl,
    starRating: {
      '@type': 'Rating',
      ratingValue: '4',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: HOTEL_INFO.ratingScore,
      bestRating: '5',
      ratingCount: HOTEL_INFO.reviewCountNumeric,
    },
    priceRange: '₹5,000 - ₹25,000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Beach Road Near Vuda Park, 505, Beach Rd, Kirlampudi Layout, Chinna Waltair, Pandurangapuram',
      addressLocality: HOTEL_INFO.address.city,
      addressRegion: HOTEL_INFO.address.state,
      postalCode: HOTEL_INFO.address.postalCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: HOTEL_INFO.coordinates.lat,
      longitude: HOTEL_INFO.coordinates.lng,
    },
  };

  const websiteEntity = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: HOTEL_INFO.fullTitle,
    url: baseUrl,
    publisher: {
      '@type': 'Organization',
      name: HOTEL_INFO.name,
      url: baseUrl,
      email: HOTEL_INFO.email,
    },
  };

  const breadcrumbEntity = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: seo.breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${baseUrl}${crumb.path}`,
    })),
  };

  const schemas: object[] = [hotelEntity, websiteEntity, breadcrumbEntity];

  if (seo.path === '/rooms' || seo.path.startsWith('/rooms/')) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do I book a room at Palm Beach Hotel, Visakhapatnam?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Guests can enquire directly via the WhatsApp Booking buttons or submit an enquiry on the Contact Us page. Booking confirmation requires advance payment, and same-day availability cannot be guaranteed.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which meals are included in the room tariffs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Non-AC and AC Deluxe rooms include Breakfast. AC Double and AC Family rooms include Breakfast & Lunch. AC Suites and AC Suites Loft rooms include Breakfast, Lunch & Dinner.',
          },
        },
        {
          '@type': 'Question',
          name: 'How close is Palm Beach Hotel to VUDA Park and RK Beach?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Palm Beach Hotel is located on Beach Road directly adjacent to VUDA Park (~0.2 to 0.5 km, a 2–3 minute walk) and approximately 2 km from Ramakrishna Beach (RK Beach).',
          },
        },
      ],
    });
  }

  if (seo.path === '/gallery') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: 'Palm Beach Hotel Visakhapatnam Photo Gallery',
      url: fullUrl,
      associatedMedia: GALLERY_ITEMS.slice(0, 12).map((item) => ({
        '@type': 'ImageObject',
        contentUrl: `${baseUrl}${item.src}`,
        name: item.title,
        description: item.alt,
      })),
    });
  }

  return schemas;
}
