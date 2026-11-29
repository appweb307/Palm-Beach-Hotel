export interface ExperienceItem {
  id: string;
  title: string;
  providerType: 'hotel-service' | 'independent-local';
  providerLabel: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'poolside-lawns',
    title: 'Poolside Relaxation & Coastal Garden Walks',
    providerType: 'hotel-service',
    providerLabel: 'On-Property Hotel Facility',
    description:
      'Start your morning or wind down after sightseeing beside our outdoor swimming pool and landscaped coastal lawns facing the Bay of Bengal breeze.',
    highlights: ['Outdoor Swimming Pool', 'Children’s Splash Pool', 'Landscaped Sea-Breeze Lawns'],
    image: '/src/assets/images/coastal_pool_lawn_1795745026049.jpg',
    imageAlt: 'Outdoor swimming pool and garden lawns at Palm Beach Hotel Visakhapatnam',
  },
  {
    id: 'wellness-fitness',
    title: 'Spa Therapies, Steam, Jacuzzi & Fitness',
    providerType: 'hotel-service',
    providerLabel: 'On-Property Wellness Facility',
    description:
      'Rejuvenate at the hotel’s on-site spa and wellness centre with massage therapies, steam and Jacuzzi sessions, or stay active in the air-conditioned fitness room.',
    highlights: ['On-Site Spa Therapies', 'Steam & Jacuzzi', 'Air-Conditioned Gym'],
    image: '/images/rooms/loft-4.jpg',
    imageAlt: 'Relaxing bath and wellness sanctuary at Palm Beach Hotel Visakhapatnam',
  },
  {
    id: 'travel-desk-sightseeing',
    title: 'Tailored Vizag Sightseeing Coordination',
    providerType: 'hotel-service',
    providerLabel: 'Hotel Concierge & Travel Desk',
    description:
      'Consult our 24-hour front desk and travel assistance team for local taxi arrangements, route timings along Beach Road, and day-trip guidance around Visakhapatnam.',
    highlights: ['Local Transport Guidance', 'Route & Timing Tips', 'Airport / Rail Transfer Support'],
    image: '/src/assets/images/hero_coastal_hotel_1795745025446.jpg',
    imageAlt: 'Palm Beach Hotel Visakhapatnam facade on Beach Road',
  },
  {
    id: 'beach-walks-sunrise',
    title: 'Sunrise & Sunset Walks Along Beach Road',
    providerType: 'independent-local',
    providerLabel: 'Independent Public Coastal Experience',
    description:
      'Step across to VUDA Park or walk south toward Ramakrishna Beach at dawn to watch fishermen launch boats into the golden Bay of Bengal surf.',
    highlights: ['Public Beachfront Promenade', 'Sunrise Photography', '2–3 Min Walk to VUDA Park'],
    image: '/src/assets/images/rk_beach_promenade_1795745026549.jpg',
    imageAlt: 'Sunrise promenade along RK Beach and Beach Road in Visakhapatnam',
  },
  {
    id: 'andhra-culinary-trail',
    title: 'Coastal Andhra Food & Local Cafés',
    providerType: 'independent-local',
    providerLabel: 'Independent Local Exploration',
    description:
      'Pair our in-house sea-view dining with local culinary exploration across Visakhapatnam—from coastal seafood thalis and bamboo chicken to evening muri mixture along RK Beach.',
    highlights: ['Coastal Andhra Flavours', 'Beach Road Evening Snacks', 'Local Filter Coffee'],
    image: '/src/assets/images/sea_view_dining_1795745026203.jpg',
    imageAlt: 'Coastal evening dining overlooking the Bay of Bengal in Visakhapatnam',
  },
  {
    id: 'cultural-coastal-drives',
    title: 'Cultural Museums, Ropeway & Coastal Drives',
    providerType: 'independent-local',
    providerLabel: 'Independent City Sightseeing',
    description:
      'Explore Visakhapatnam’s maritime heritage at INS Kursura Submarine Museum and Visakha Museum, ride the Kailasagiri ropeway, or drive along the Bheemili coastal highway to Rushikonda and Thotlakonda.',
    highlights: ['Maritime Museums', 'Kailasagiri Ropeway', 'Rushikonda & Thotlakonda Drives'],
    image: '/src/assets/images/kailasagiri_coastline_1795745027179.jpg',
    imageAlt: 'Scenic coastal hills and bay views of Kailasagiri and Rushikonda in Visakhapatnam',
  },
];

export interface StayPackage {
  id: string;
  title: string;
  subtitle: string;
  roomNames: string[];
  startingTariff: string;
  inclusions: string[];
  notes: string;
  image: string;
}

export const STAY_OFFERS: StayPackage[] = [
  {
    id: 'bed-and-breakfast',
    title: 'Coastal Bed & Breakfast Stay',
    subtitle: 'Non-AC Room & AC Deluxe Room Tariff Plan',
    roomNames: ['Non-AC Room', 'AC Deluxe Room'],
    startingTariff: 'From ₹5,000 / night',
    inclusions: [
      'Morning Breakfast Included',
      'Complimentary High-Speed Wi-Fi',
      'LED / Smart TV & Attached Bathroom',
      'Access to Hotel Grounds & Beach Road Promenade',
    ],
    notes: 'Non-AC Room starts from ₹5,000 / night; AC Deluxe Room starts from ₹7,500 + Tax / night.',
    image: '/images/rooms/deluxe-1.jpg',
  },
  {
    id: 'half-board-family',
    title: 'Half-Board Stay (Breakfast & Lunch Included)',
    subtitle: 'AC Double Room & AC Family Room Plan',
    roomNames: ['AC Double Room', 'AC Family Room'],
    startingTariff: 'From ₹8,500 + Tax / night',
    inclusions: [
      'Daily Breakfast & Lunch Included in Tariff',
      'Air-Conditioned 2–3 Pax Accommodation',
      'Valley View (AC Double) or Mountain View (AC Family)',
      'Complimentary Wi-Fi & LED / Smart TV',
    ],
    notes: 'AC Double Room starts from ₹8,500 + Tax / night; AC Family Room starts from ₹10,000 + Tax / night.',
    image: '/images/rooms/family-1.jpg',
  },
  {
    id: 'full-board-cottage-retreat',
    title: 'All-Meals Private Cottage & Loft Pool Retreat',
    subtitle: 'AC Suites Room & AC Suites Loft Room Full-Board Plan',
    roomNames: ['AC Suites Room', 'AC Suites Loft Room'],
    startingTariff: 'From ₹20,000 / night',
    inclusions: [
      'Breakfast, Lunch & Dinner Included Daily',
      'Private Cottage or Premium Private Cottage Privacy',
      'Private Swimming Pool & Bathtub (AC Suites Loft Room)',
      '2 King Size Beds (Loft) or Balcony View (Suite)',
    ],
    notes:
      'AC Suites Room starts from ₹20,000 / night; AC Suites Loft Room starts from ₹25,000 + Tax / night. Advance payment is required to confirm any booking.',
    image: '/images/rooms/loft-3.jpg',
  },
];
