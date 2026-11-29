export interface Attraction {
  id: string;
  name: string;
  zone: 'nearby' | 'coastal-drive';
  distanceApprox: string;
  travelTimeApprox: string;
  location: string;
  importance: string;
  description: string;
  visitorExperience: string;
  image: string;
  imageAlt: string;
  mapsUrl: string;
}

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'vuda-park',
    name: 'VMRDA VUDA Park (APJ Abdul Kalam Park)',
    zone: 'nearby',
    distanceApprox: '~0.2–0.5 km',
    travelTimeApprox: '2–3 min walk',
    location: 'Beach Road, adjacent to Palm Beach Hotel',
    importance: 'Flagship landscaped coastal park and seaside recreational promenade on Beach Road.',
    description:
      'Directly neighbouring Palm Beach Hotel along Beach Road, VMRDA VUDA Park spans manicured seaside lawns, shaded walking paths, musical fountains, and family play zones overlooking the Bay of Bengal.',
    visitorExperience:
      'Take an unhurried sunrise walk beneath palm groves or enjoy breezy evening strolls steps from the hotel gate.',
    image: '/src/assets/images/coastal_pool_lawn_1795745026049.jpg',
    imageAlt: 'Coastal greenery and palm walkways along Beach Road near VUDA Park in Visakhapatnam',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=VUDA+Park+Visakhapatnam',
  },
  {
    id: 'visakha-museum',
    name: 'Visakha Museum',
    zone: 'nearby',
    distanceApprox: '~1.4–1.5 km south',
    travelTimeApprox: '4–6 min drive',
    location: 'RK Beach Road, Visakhapatnam',
    importance: 'Regional heritage and maritime history museum housed in a coastal colonial-era bungalow.',
    description:
      'Located just south of the hotel along Beach Road, Visakha Museum preserves Kalingandhra cultural artefacts, historic photographs of Visakhapatnam port, royal armoury, and maritime memorabilia.',
    visitorExperience:
      'Ideal for a quiet mid-morning cultural visit pairing local coastal history with sea-facing lawns.',
    image: '/src/assets/images/rk_beach_promenade_1795745026549.jpg',
    imageAlt: 'Beach Road coastal stretch near Visakha Museum in Visakhapatnam',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Visakha+Museum+Visakhapatnam',
  },
  {
    id: 'sri-kali-temple',
    name: 'Sri Kali Temple',
    zone: 'nearby',
    distanceApprox: '~1.8 km south',
    travelTimeApprox: '5–7 min drive',
    location: 'RK Beach Road, Pandurangapuram',
    importance: 'Distinctive beachfront Hindu shrine renowned for its red-and-white stepped architecture.',
    description:
      'Situated along the Ramakrishna Beach shoreline, Sri Kali Temple is an active coastal place of worship featuring intricate architectural tiers and serene views of the Bay of Bengal waves.',
    visitorExperience:
      'Visit during morning or evening aarti hours before continuing along the RK Beach promenade.',
    image: '/src/assets/images/rk_beach_promenade_1795745026549.jpg',
    imageAlt: 'Ramakrishna Beach Road corridor near Sri Kali Temple in Visakhapatnam',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sri+Kali+Temple+RK+Beach+Visakhapatnam',
  },
  {
    id: 'rk-beach',
    name: 'Ramakrishna Beach (RK Beach)',
    zone: 'nearby',
    distanceApprox: '~2 km south',
    travelTimeApprox: '5–7 min drive · ~20 min walk',
    location: 'Beach Road, Central Visakhapatnam Coast',
    importance: 'Visakhapatnam’s most iconic urban beachfront promenade and cultural shoreline.',
    description:
      'Stretching south from Palm Beach Hotel along Beach Road, RK Beach is the lively heart of coastal Vizag—framed by paved oceanfront walkways, morning walkers, evening street snacks, and cultural monuments.',
    visitorExperience:
      'Experience golden Bay of Bengal sunrises, breezy sunset walks, and easy access to nearby museums.',
    image: '/src/assets/images/rk_beach_promenade_1795745026549.jpg',
    imageAlt: 'Ramakrishna Beach promenade and golden Bay of Bengal shoreline at sunrise',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ramakrishna+Beach+Visakhapatnam',
  },
  {
    id: 'matsyadarshini-aquarium',
    name: 'Matsyadarshini Aquarium',
    zone: 'nearby',
    distanceApprox: '~2 km south',
    travelTimeApprox: '5–7 min drive',
    location: 'RK Beach Road, Visakhapatnam',
    importance: 'Public marine aquarium showcasing freshwater and Bay of Bengal coastal species.',
    description:
      'Set directly beside RK Beach, Matsyadarshini houses marine and freshwater tanks displaying colourful reef fish, sea turtles, eels, and local marine fauna for visitors of all ages.',
    visitorExperience:
      'A compact, family-friendly indoor stop easily combined with an afternoon visit to RK Beach.',
    image: '/src/assets/images/rk_beach_promenade_1795745026549.jpg',
    imageAlt: 'Visakhapatnam beachfront near Matsyadarshini Aquarium on RK Beach',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Matsyadarshini+Aquarium+Visakhapatnam',
  },
  {
    id: 'ins-kursura',
    name: 'INS Kursura Submarine Museum',
    zone: 'nearby',
    distanceApprox: '~3 km south',
    travelTimeApprox: '7–10 min drive',
    location: 'RK Beach Road, Visakhapatnam',
    importance: 'India’s first decommissioned naval submarine converted into a walk-through museum on the beach.',
    description:
      'Permanently berthed on the sands of RK Beach, the decommissioned Kalvari-class diesel-electric submarine INS Kursura (S20) lets visitors walk inside authentic control rooms, torpedo bays, and crew quarters.',
    visitorExperience:
      'Guided tours explain naval life underwater; best visited in late afternoon before dusk along RK Beach.',
    image: '/src/assets/images/rk_beach_promenade_1795745026549.jpg',
    imageAlt: 'RK Beach shoreline corridor leading to INS Kursura Submarine Museum',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=INS+Kursura+Submarine+Museum+Visakhapatnam',
  },
  {
    id: 'tenneti-park',
    name: 'Tenneti Park',
    zone: 'nearby',
    distanceApprox: '~3.4 km north',
    travelTimeApprox: '5–10 min drive',
    location: 'Beach Road, Jodugullapalem',
    importance: 'Elevated cliffside ocean park offering sweeping views over the Bay of Bengal.',
    description:
      'Just a short drive north up Beach Road toward Kailasagiri, Tenneti Park sits on a coastal bluff with terraced lawns, shaded benches, and direct staircases descending toward rocky coastal coves.',
    visitorExperience:
      'Popular for sunset photography, cool sea breezes, and unobstructed panoramas of ships anchored off Vizag.',
    image: '/src/assets/images/kailasagiri_coastline_1795745027179.jpg',
    imageAlt: 'Coastal hills and scenic Bay of Bengal overlooks near Tenneti Park Visakhapatnam',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tenneti+Park+Visakhapatnam',
  },
  {
    id: 'indira-gandhi-zoological-park',
    name: 'Indira Gandhi Zoological Park',
    zone: 'coastal-drive',
    distanceApprox: '~6.4 km north',
    travelTimeApprox: '~15 min drive',
    location: 'Seethakonda Reserve Forest, Near Dairy Farm',
    importance: 'Expansive open-moat zoological park nestled inside natural Eastern Ghats forest terrain.',
    description:
      'Bordered by the Kambalakonda wildlife reserve hills and the Bay of Bengal coast, the Indira Gandhi Zoological Park is home to big cats, primates, reptiles, and native birdlife in spacious forested enclosures.',
    visitorExperience:
      'Plan a morning half-day visit with comfortable walking shoes or battery-operated park vehicles.',
    image: '/src/assets/images/kailasagiri_coastline_1795745027179.jpg',
    imageAlt: 'Lush Eastern Ghats greenery bordering Visakhapatnam northern parks',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Indira+Gandhi+Zoological+Park+Visakhapatnam',
  },
  {
    id: 'kailasagiri',
    name: 'Kailasagiri Hilltop Park',
    zone: 'coastal-drive',
    distanceApprox: '~6–7 km north',
    travelTimeApprox: '~15 min drive',
    location: 'Hilltop Park above Beach Road',
    importance: 'Signature panoramic hilltop viewpoint famous for its Shiva-Parvati statues and coastal ropeway.',
    description:
      'Rising gracefully above the northern curve of Beach Road, Kailasagiri overlooks both the glittering Visakhapatnam cityscape and the sweeping Bay of Bengal coastline.',
    visitorExperience:
      'Ascend via the scenic ghat road or cable ropeway in late afternoon to watch twilight fall over the bay.',
    image: '/src/assets/images/kailasagiri_coastline_1795745027179.jpg',
    imageAlt: 'Kailasagiri hilltop overlooking Visakhapatnam coastline and Bay of Bengal',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kailasagiri+Visakhapatnam',
  },
  {
    id: 'rushikonda-beach',
    name: 'Rushikonda Beach',
    zone: 'coastal-drive',
    distanceApprox: '~9–10 km north',
    travelTimeApprox: '20–25 min drive',
    location: 'Rushikonda Coast, Beach Road North',
    importance: 'Blue-Flag-recognised golden bay framed by lush green headlands.',
    description:
      'Driving north along the scenic coastal highway past Kailasagiri brings you to Rushikonda Beach—a broad, clean sandy crescent known for gentle surf and independently operated water sports.',
    visitorExperience:
      'Ideal for morning beach outings, swimming in designated zones, and coastal scenic drives.',
    image: '/src/assets/images/kailasagiri_coastline_1795745027179.jpg',
    imageAlt: 'Curved sandy shoreline and turquoise waters of Rushikonda Beach Visakhapatnam',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rushikonda+Beach+Visakhapatnam',
  },
  {
    id: 'thotlakonda',
    name: 'Thotlakonda Buddhist Complex',
    zone: 'coastal-drive',
    distanceApprox: '~11–12 km north-east',
    travelTimeApprox: '20–25 min drive',
    location: 'Mangamaripeta Hill, Bheemili Coastal Road',
    importance: 'Ancient hilltop Buddhist monastic ruins dating back over two millennia overlooking the ocean.',
    description:
      'Perched on a breezy coastal hill above Mangamaripeta along the Bheemili road, Thotlakonda preserves stone stupas, viharas, and rock-cut cisterns from Andhra Pradesh’s ancient maritime Buddhist heritage.',
    visitorExperience:
      'Best explored in the cool early morning or golden late afternoon for both archaeology and sea views.',
    image: '/src/assets/images/kailasagiri_coastline_1795745027179.jpg',
    imageAlt: 'Elevated coastal hills along the Bheemili road toward Thotlakonda Buddhist Complex',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Thotlakonda+Buddhist+Complex+Visakhapatnam',
  },
  {
    id: 'dolphins-nose',
    name: "Dolphin's Nose & Lighthouse",
    zone: 'coastal-drive',
    distanceApprox: '~12–13 km south',
    travelTimeApprox: '25–30 min drive',
    location: 'Southern Promontory, Yarada Hill Road',
    importance: 'Dramatic coastal headland and historic lighthouse overlooking Visakhapatnam Harbour.',
    description:
      "Shaped like a dolphin's snout jutting into the Bay of Bengal at the southern end of the city, Dolphin's Nose offers elevated views across the shipping channel, harbour entrance, and coastline.",
    visitorExperience:
      'Check lighthouse visiting hours in advance and combine the drive with Yarada Beach beyond the hill.',
    image: '/src/assets/images/rk_beach_promenade_1795745026549.jpg',
    imageAlt: 'Southern Bay of Bengal horizon viewed along the Visakhapatnam coast',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dolphins+Nose+Lighthouse+Visakhapatnam',
  },
  {
    id: 'yarada-beach',
    name: 'Yarada Beach',
    zone: 'coastal-drive',
    distanceApprox: '~15–16 km south-west',
    travelTimeApprox: '35–45 min drive',
    location: 'Yarada Village, Beyond Dolphin’s Nose Ghat Road',
    importance: 'Secluded, unspoilt crescent beach surrounded by steep green coastal hills on three sides.',
    description:
      'Reached via the winding ghat road past Dolphin’s Nose, Yarada Beach rewards visitors with soft golden sand, dramatic rock outcrops, and peaceful ocean panoramas away from urban traffic.',
    visitorExperience:
      'Plan a half-day excursion with daylight return along the ghat road.',
    image: '/src/assets/images/kailasagiri_coastline_1795745027179.jpg',
    imageAlt: 'Secluded green hills and curved golden beach along the Visakhapatnam coastline',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Yarada+Beach+Visakhapatnam',
  },
];
