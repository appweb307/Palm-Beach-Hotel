export interface AmenityItem {
  id: string;
  title: string;
  category: 'Recreation & Wellness' | 'Dining & Hospitality' | 'Guest Services' | 'Business & Events';
  summary: string;
  benefit: string;
  iconName:
    | 'waves'
    | 'utensils'
    | 'wifi'
    | 'dumbbell'
    | 'sparkles'
    | 'car'
    | 'clock'
    | 'briefcase'
    | 'shirt'
    | 'compass'
    | 'bell';
  image?: string;
}

export const HOTEL_AMENITIES: AmenityItem[] = [
  {
    id: 'swimming-pool',
    title: 'Outdoor Swimming Pool & Kids’ Splash Pool',
    category: 'Recreation & Wellness',
    summary:
      'Set amidst palm-fringed coastal lawns overlooking the Bay of Bengal horizon, the outdoor swimming pool and dedicated children’s splash pool offer refreshing leisure throughout the day.',
    benefit: 'Ideal for morning laps, family pool hours, and sunset relaxation beside the sea breeze.',
    iconName: 'waves',
    image: '/src/assets/images/coastal_pool_lawn_1795745026049.jpg',
  },
  {
    id: 'dining-restaurants',
    title: 'Multi-Cuisine & Sea-View Dining',
    category: 'Dining & Hospitality',
    summary:
      'Indoor and open-air sea-view dining spaces serving authentic coastal Andhra flavours, regional Indian classics, and continental favourites alongside daily breakfast, lunch, and dinner service.',
    benefit: 'Enjoy unhurried meals overlooking the coastline without leaving the hotel grounds.',
    iconName: 'utensils',
    image: '/src/assets/images/sea_view_dining_1795745026203.jpg',
  },
  {
    id: 'free-wifi',
    title: 'Complimentary High-Speed Wi-Fi',
    category: 'Guest Services',
    summary:
      'Reliable wireless internet access across guest rooms, private cottages, lobby lounges, and business areas at no extra charge.',
    benefit: 'Supports remote work, video calls, and effortless travel planning throughout your stay.',
    iconName: 'wifi',
  },
  {
    id: 'fitness-centre',
    title: 'Air-Conditioned Fitness Centre',
    category: 'Recreation & Wellness',
    summary:
      'Climate-controlled gymnasium equipped for daily cardio and strength routines while travelling.',
    benefit: 'Maintain your wellness schedule comfortably regardless of outdoor coastal humidity.',
    iconName: 'dumbbell',
  },
  {
    id: 'spa-wellness',
    title: 'Wellness Spa, Steam & Jacuzzi',
    category: 'Recreation & Wellness',
    summary:
      'On-site spa and wellness facilities offering restorative massage therapies, steam room sessions, and Jacuzzi relaxation.',
    benefit: 'Unwind after long flights, conferences, or full-day Visakhapatnam coastal sightseeing.',
    iconName: 'sparkles',
  },
  {
    id: 'room-service',
    title: 'In-Room Dining & Housekeeping',
    category: 'Dining & Hospitality',
    summary:
      'Daily housekeeping paired with prompt room service so meals, beverages, and guest requests arrive directly at your room or private cottage.',
    benefit: 'Convenient private dining for families, late arrivals, and quiet mornings in.',
    iconName: 'bell',
  },
  {
    id: 'parking',
    title: 'Complimentary Private On-Site Parking',
    category: 'Guest Services',
    summary:
      'Dedicated private parking within the Beach Road hotel premises for guest vehicles and hired tour cars.',
    benefit: 'Stress-free arrival and departure along Visakhapatnam’s busy coastal promenade.',
    iconName: 'car',
  },
  {
    id: 'reception-concierge',
    title: '24-Hour Front Desk & Concierge',
    category: 'Guest Services',
    summary:
      'Round-the-clock reception team assisting with check-in formalities, local orientation, luggage storage, and guest enquiries.',
    benefit: 'Dependable assistance at any hour for early coastal departures or late train and flight arrivals.',
    iconName: 'clock',
  },
  {
    id: 'travel-assistance',
    title: 'Sightseeing & Travel Desk Assistance',
    category: 'Guest Services',
    summary:
      'Local guidance and travel coordination for visiting RK Beach, Kailasagiri, Rushikonda, Araku Valley routes, and airport or railway transfers.',
    benefit: 'Plan local itineraries smoothly with realistic Visakhapatnam travel timings.',
    iconName: 'compass',
  },
  {
    id: 'banquet-events',
    title: 'Banquet Halls, Business Centre & Coastal Lawns',
    category: 'Business & Events',
    summary:
      'Indoor conference and banquet venues paired with expansive manicured coastal lawns suitable for corporate meets, family celebrations, and receptions.',
    benefit: 'Versatile indoor and sea-breeze outdoor event spaces right opposite VUDA Park.',
    iconName: 'briefcase',
    image: '/src/assets/images/hero_coastal_hotel_1795745025446.jpg',
  },
  {
    id: 'laundry-services',
    title: 'Laundry & Dry-Cleaning Service',
    category: 'Guest Services',
    summary:
      'On-property laundry and garment pressing service available for business travellers and extended coastal holidays.',
    benefit: 'Keep formal and holiday attire crisp across multi-day stays.',
    iconName: 'shirt',
  },
];

export const DINING_HIGHLIGHTS = [
  {
    title: 'Sea-View Open-Air Dining',
    description:
      'Dine beside the Bay of Bengal breeze on our coastal terrace and garden-facing dining spaces, showcasing freshly prepared Coastal Andhra dishes, tandoor specialties, North and South Indian staples, and continental selections.',
    timing: 'Breakfast, Lunch & Dinner Service',
    image: '/src/assets/images/sea_view_dining_1795745026203.jpg',
  },
  {
    title: 'Meal-Inclusive Room Tariffs',
    description:
      'Select room categories include structured meal plans directly in the nightly tariff: Breakfast is included with Non-AC and AC Deluxe rooms; Breakfast & Lunch with AC Double and AC Family rooms; and full-board Breakfast, Lunch & Dinner with AC Suites and AC Suites Loft rooms.',
    timing: 'Included per selected room category',
    image: '/src/assets/images/coastal_pool_lawn_1795745026049.jpg',
  },
  {
    title: 'Private Cottage & In-Room Service',
    description:
      'Guests staying in Private Cottages, Suites, and standard rooms can enjoy relaxed in-room dining or request evening tea and coastal snacks arranged directly by our hospitality team.',
    timing: 'Daily Guest Room Service',
    image: '/images/rooms/suite-2.jpg',
  },
];
