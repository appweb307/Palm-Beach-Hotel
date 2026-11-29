export const HOTEL_INFO = {
  name: 'Palm Beach Hotel',
  fullTitle: 'Palm Beach Hotel, Visakhapatnam',
  category: '4-Star Hotel',
  ratingScore: '4.2',
  ratingScale: '5',
  reviewCountLabel: '9.4K reviews',
  reviewCountNumeric: 9400,
  address: {
    line1: 'Beach Road Near Vuda Park, 505, Beach Rd',
    line2: 'Kirlampudi Layout, Chinna Waltair, Pandurangapuram',
    city: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    postalCode: '530017',
    country: 'India',
    full: 'Beach Road Near Vuda Park, 505, Beach Rd, Kirlampudi Layout, Chinna Waltair, Pandurangapuram, Visakhapatnam, Andhra Pradesh 530017, India.',
  },
  email: 'support.reservation.desk@gmail.com',
  mapsUrl: 'https://share.google/Ordle5CGPC0oBJsxh',
  mapsEmbedQuery: 'Palm+Beach+Hotel+Beach+Road+Near+VUDA+Park+Visakhapatnam+530017',
  coordinates: {
    lat: 17.7176,
    lng: 83.3292,
  },
  reservationGuidelines: [
    'Booking will not be confirmed without advance payment.',
    'Same-day room availability cannot be guaranteed.',
    'Sending a WhatsApp or web enquiry is a reservation request; confirmation is shared by our reservation desk upon verification and advance payment.',
  ],
  images: {
    heroExterior: '/src/assets/images/hero_coastal_hotel_1795745025446.jpg',
    poolAndLawn: '/src/assets/images/coastal_pool_lawn_1795745026049.jpg',
    seaViewDining: '/src/assets/images/sea_view_dining_1795745026203.jpg',
    rkBeachPromenade: '/src/assets/images/rk_beach_promenade_1795745026549.jpg',
    kailasagiriCoastline: '/src/assets/images/kailasagiri_coastline_1795745027179.jpg',
  },
} as const;

const WHATSAPP_ENDPOINT = 'https://wa.me/916207799112';

export function buildWhatsAppBookingUrl(roomName?: string, customNote?: string): string {
  let message =
    'Hello Palm Beach Hotel, Visakhapatnam. I would like to enquire about room availability and booking. Please share room categories, prices and booking details.';

  if (roomName) {
    message = `Hello Palm Beach Hotel, Visakhapatnam. I would like to enquire about room availability and booking for the ${roomName}. Please share room categories, prices and booking details.`;
  }

  if (customNote) {
    message = `${message}\n\n${customNote}`;
  }

  return `${WHATSAPP_ENDPOINT}?text=${encodeURIComponent(message)}`;
}
