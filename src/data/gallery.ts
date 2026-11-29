import {HOTEL_INFO} from './hotel.ts';
import {ROOM_CATEGORIES} from './rooms.ts';

export type GalleryCategory =
  | 'All'
  | 'Rooms & Suites'
  | 'Hotel Exterior & Pool'
  | 'Dining'
  | 'Beach Road & Coastline';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  roomSlug?: string;
}

const PROPERTY_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'hotel-exterior-golden-hour',
    src: HOTEL_INFO.images.heroExterior,
    alt: 'Palm Beach Hotel Visakhapatnam beachfront facade along Beach Road overlooking the Bay of Bengal',
    title: 'Beach Road Exterior & Ocean Horizon',
    category: 'Hotel Exterior & Pool',
  },
  {
    id: 'hotel-pool-lawns',
    src: HOTEL_INFO.images.poolAndLawn,
    alt: 'Palm-fringed outdoor swimming pool and coastal garden lawn at Palm Beach Hotel Visakhapatnam',
    title: 'Outdoor Swimming Pool & Coastal Lawns',
    category: 'Hotel Exterior & Pool',
  },
  {
    id: 'sea-view-terrace-dining',
    src: HOTEL_INFO.images.seaViewDining,
    alt: 'Open-air coastal sea-view dining terrace overlooking the Bay of Bengal at dusk',
    title: 'Sea-View Coastal Dining Terrace',
    category: 'Dining',
  },
  {
    id: 'rk-beach-coastline',
    src: HOTEL_INFO.images.rkBeachPromenade,
    alt: 'Visakhapatnam Beach Road promenade and Ramakrishna Beach shoreline at sunrise',
    title: 'Beach Road & RK Beach Promenade',
    category: 'Beach Road & Coastline',
  },
  {
    id: 'kailasagiri-rushikonda-coast',
    src: HOTEL_INFO.images.kailasagiriCoastline,
    alt: 'Panoramic view of Kailasagiri coastal hills and Rushikonda Bay in Visakhapatnam',
    title: 'Kailasagiri & Rushikonda Coastline',
    category: 'Beach Road & Coastline',
  },
];

const ROOM_GALLERY_ITEMS: GalleryItem[] = ROOM_CATEGORIES.flatMap((room) =>
  room.images.map((img, idx) => ({
    id: `${room.slug}-${idx + 1}`,
    src: img.src,
    alt: img.alt,
    title: `${room.name} · View ${idx + 1}`,
    category: 'Rooms & Suites' as const,
    roomSlug: room.slug,
  })),
);

export const GALLERY_ITEMS: GalleryItem[] = [
  ...PROPERTY_GALLERY_ITEMS,
  ...ROOM_GALLERY_ITEMS,
];
