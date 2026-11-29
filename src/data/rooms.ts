export interface RoomCategory {
  id: string;
  slug: string;
  name: string;
  categoryType: 'non-ac' | 'ac-room' | 'suite';
  occupancy: string;
  priceAmount: number;
  priceDisplay: string;
  taxNote: string;
  mealPlan: string;
  viewType: string;
  climateControl: string;
  beddingNote: string;
  highlights: string[];
  facilities: string[];
  images: {
    src: string;
    alt: string;
  }[];
  summary: string;
  description: string;
  suitedFor: string;
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'non-ac-room',
    slug: 'non-ac-room',
    name: 'Non-AC Room',
    categoryType: 'non-ac',
    occupancy: '2 Adults',
    priceAmount: 5000,
    priceDisplay: '₹5,000',
    taxNote: 'Tariff from ₹5,000 / night',
    mealPlan: 'Breakfast Included',
    viewType: 'Property Courtyard',
    climateControl: 'Ceiling Fan',
    beddingNote: 'Double occupancy layout for 2 Adults',
    highlights: ['Breakfast', 'Ceiling Fan', 'Free Wi-Fi'],
    facilities: [
      'Breakfast',
      'Free Wi-Fi',
      'LED / Smart TV',
      'Attached Bathroom',
      '2 Adults',
      'Ceiling Fan',
    ],
    images: [
      {
        src: '/images/rooms/nonac-1.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam Non-AC Room bedroom view with comfortable bedding',
      },
      {
        src: '/images/rooms/nonac-2.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam Non-AC Room interior seating and lighting',
      },
      {
        src: '/images/rooms/nonac-3.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam Non-AC Room attached bathroom and vanity',
      },
    ],
    summary:
      'Comfortable standard accommodation for two adults with daily breakfast, ceiling fan ventilation, LED/Smart TV, and attached private bathroom.',
    description:
      'Designed for solo travellers or couples seeking a practical, well-kept stay along Visakhapatnam’s Beach Road corridor, the Non-AC Room pairs essential comforts with direct access to the hotel’s coastal lawns and dining areas. Includes complimentary breakfast, free Wi-Fi, an LED / Smart TV, ceiling fan ventilation, and an attached bathroom.',
    suitedFor: 'Short coastal stopovers, budget-conscious couples, and solo business guests',
  },
  {
    id: 'ac-deluxe-room',
    slug: 'ac-deluxe-room',
    name: 'AC Deluxe Room',
    categoryType: 'ac-room',
    occupancy: '2 Pax',
    priceAmount: 7500,
    priceDisplay: '₹7,500 + Tax',
    taxNote: 'Tariff from ₹7,500 + Tax / night',
    mealPlan: 'Breakfast Included',
    viewType: 'Window View',
    climateControl: 'Air Conditioning',
    beddingNote: 'Designed for 2 Pax',
    highlights: ['Air Conditioning', 'Window View', 'Breakfast'],
    facilities: [
      'Breakfast',
      'Window View',
      'Free Wi-Fi',
      'LED / Smart TV',
      'Attached Bathroom',
      'Air Conditioning',
    ],
    images: [
      {
        src: '/images/rooms/deluxe-1.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Deluxe Room interior and bedding',
      },
      {
        src: '/images/rooms/deluxe-2.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Deluxe Room window view and seating space',
      },
      {
        src: '/images/rooms/deluxe-3.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Deluxe Room attached bathroom',
      },
    ],
    summary:
      'Climate-controlled 2-person stay featuring natural window light, daily breakfast, free Wi-Fi, and LED / Smart TV entertainment.',
    description:
      'The AC Deluxe Room offers calm, air-conditioned comfort after a day exploring Ramakrishna Beach or attending meetings in Visakhapatnam. Large windows bring in natural coastal daylight, complemented by complimentary breakfast, high-speed Wi-Fi, LED / Smart TV, and a well-appointed attached bathroom.',
    suitedFor: 'Couples, corporate travellers, and weekend visitors to Beach Road',
  },
  {
    id: 'ac-double-room',
    slug: 'ac-double-room',
    name: 'AC Double Room',
    categoryType: 'ac-room',
    occupancy: '2–3 Pax',
    priceAmount: 8500,
    priceDisplay: '₹8,500 + Tax',
    taxNote: 'Tariff from ₹8,500 + Tax / night',
    mealPlan: 'Breakfast & Lunch Included',
    viewType: 'Valley View',
    climateControl: 'Air Conditioning',
    beddingNote: 'Flexible accommodation for 2–3 Pax',
    highlights: ['Breakfast & Lunch', 'Valley View', '2–3 Pax'],
    facilities: [
      'Breakfast & Lunch',
      'Valley View',
      'Free Wi-Fi',
      'LED / Smart TV',
      'Attached Bathroom',
      'Air Conditioning',
    ],
    images: [
      {
        src: '/images/rooms/double-1.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Double Room main sleeping area',
      },
      {
        src: '/images/rooms/double-2.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Double Room interior furnishings and view',
      },
      {
        src: '/images/rooms/double-3.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Double Room attached private bathroom',
      },
    ],
    summary:
      'Air-conditioned double room for 2–3 guests with scenic valley views, included breakfast and lunch, Smart TV, and complimentary Wi-Fi.',
    description:
      'Ideal for couples or small travel parties of up to three guests, the AC Double Room combines relaxing Valley View vistas with generous meal convenience—including both breakfast and lunch in your stay tariff. Guests enjoy crisp air conditioning, free Wi-Fi, an LED / Smart TV, and an attached bathroom.',
    suitedFor: 'Couples, small groups of three, and extended leisure stays',
  },
  {
    id: 'ac-family-room',
    slug: 'ac-family-room',
    name: 'AC Family Room',
    categoryType: 'ac-room',
    occupancy: '3 Pax',
    priceAmount: 10000,
    priceDisplay: '₹10,000 + Tax',
    taxNote: 'Tariff from ₹10,000 + Tax / night',
    mealPlan: 'Breakfast & Lunch Included',
    viewType: 'Mountain View',
    climateControl: 'Air Conditioning',
    beddingNote: 'Configured for 3 Pax',
    highlights: ['Breakfast & Lunch', 'Mountain View', '3 Pax'],
    facilities: [
      'Breakfast & Lunch',
      'Mountain View',
      'Free Wi-Fi',
      'LED / Smart TV',
      'Attached Bathroom',
      'Air Conditioning',
    ],
    images: [
      {
        src: '/images/rooms/family-1.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Family Room spacious bedroom layout',
      },
      {
        src: '/images/rooms/family-2.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Family Room seating and interior detail',
      },
      {
        src: '/images/rooms/family-3.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Family Room bathroom amenities',
      },
    ],
    summary:
      'Spacious air-conditioned family accommodation for 3 guests with Mountain View outlook and included breakfast and lunch.',
    description:
      'Thoughtfully arranged for families exploring Visakhapatnam’s beaches, parks, and museums, the AC Family Room comfortably hosts three guests with a scenic Mountain View aspect. Your stay includes both breakfast and lunch, air conditioning, complimentary Wi-Fi, an LED / Smart TV, and an attached bathroom.',
    suitedFor: 'Families with children and three-guest holiday itineraries',
  },
  {
    id: 'ac-suites-room',
    slug: 'ac-suites-room',
    name: 'AC Suites Room',
    categoryType: 'suite',
    occupancy: '2–3 Pax',
    priceAmount: 20000,
    priceDisplay: '₹20,000',
    taxNote: 'Tariff from ₹20,000 / night',
    mealPlan: 'Breakfast, Lunch & Dinner Included',
    viewType: 'Balcony View',
    climateControl: 'Air Conditioning',
    beddingNote: 'Private Cottage Suite for 2–3 Pax',
    highlights: ['Private Cottage', 'All Meals Included', 'Balcony View'],
    facilities: [
      'Private Cottage',
      'Balcony View',
      'Breakfast, Lunch & Dinner',
      'Free Wi-Fi',
      'LED / Smart TV',
      'Attached Bathroom',
    ],
    images: [
      {
        src: '/images/rooms/suite-1.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Suites Room private cottage bedroom',
      },
      {
        src: '/images/rooms/suite-2.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Suites Room lounge and balcony access',
      },
      {
        src: '/images/rooms/suite-3.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Suites Room ensuite bathroom',
      },
    ],
    summary:
      'Private cottage-style suite for 2–3 guests featuring a private balcony view and full-board breakfast, lunch, and dinner.',
    description:
      'Offering enhanced privacy and resort-style tranquillity on Beach Road, the AC Suites Room is set as a Private Cottage with its own Balcony View. Designed for guests who prefer seamless all-day hospitality, the tariff includes breakfast, lunch, and dinner along with free Wi-Fi, LED / Smart TV, and a spacious attached bathroom.',
    suitedFor: 'Anniversary getaways, relaxed family retreats, and VIP coastal stays',
  },
  {
    id: 'ac-suites-loft-room',
    slug: 'ac-suites-loft-room',
    name: 'AC Suites Loft Room',
    categoryType: 'suite',
    occupancy: 'Premium Suite',
    priceAmount: 25000,
    priceDisplay: '₹25,000 + Tax',
    taxNote: 'Tariff from ₹25,000 + Tax / night',
    mealPlan: 'Breakfast, Lunch & Dinner Included',
    viewType: 'Private Pool & Cottage Grounds',
    climateControl: 'Air Conditioning',
    beddingNote: '2 King Size Beds',
    highlights: ['Private Swimming Pool', 'Premium Private Cottage', '2 King Size Beds'],
    facilities: [
      'Breakfast, Lunch & Dinner',
      'Premium Private Cottage',
      'Private Swimming Pool',
      'Free Wi-Fi',
      'Bathtub',
      '2 King Size Beds',
    ],
    images: [
      {
        src: '/images/rooms/loft-1.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Suites Loft Room primary living and sleeping space',
      },
      {
        src: '/images/rooms/loft-2.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Suites Loft Room king bedding interior',
      },
      {
        src: '/images/rooms/loft-3.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Suites Loft Room private swimming pool deck',
      },
      {
        src: '/images/rooms/loft-4.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Suites Loft Room luxury bathtub and bath suite',
      },
      {
        src: '/images/rooms/loft-5.jpg',
        alt: 'Palm Beach Hotel Visakhapatnam AC Suites Loft Room private cottage facade and lounge',
      },
    ],
    summary:
      'Flagship Premium Private Cottage featuring a private swimming pool, 2 King Size Beds, deep soaking bathtub, and all three daily meals.',
    description:
      'The signature accommodation at Palm Beach Hotel, the AC Suites Loft Room is a Premium Private Cottage built for celebratory escapes and spacious family luxury. Featuring 2 King Size Beds, a private swimming pool, a relaxing soaking bathtub, complimentary Wi-Fi, and full-board breakfast, lunch, and dinner, it delivers an unmatched coastal sanctuary in Visakhapatnam.',
    suitedFor: 'Celebration stays, luxury family holidays, and multi-day coastal retreats',
  },
];

export function getRoomBySlug(slug: string): RoomCategory | undefined {
  return ROOM_CATEGORIES.find((room) => room.slug === slug);
}
