// One place for the facts. Anything in [brackets] is unconfirmed:
// fill it in here and every page picks it up.

export const site = {
  name: 'Sherpa Camp',
  fullName: 'Sherpa Camp Ellijay',
  url: 'https://sherpacampellijay.com',
  airbnb: 'https://www.airbnb.com/rooms/1178587865414614664',
  instagram: 'https://www.instagram.com/sherpacampellijay/',
  instagramHandle: '@sherpacampellijay',
  address: {
    street: '11825 Old CCC Camp Road',
    city: 'Chatsworth',
    state: 'GA',
    zip: '[ZIP]', // Starstruck shows 30701, which is Calhoun's ZIP. Confirm.
  },
  // Pin for the guest guide's sunset and weather line. Leave null until
  // Javi drops a pin at the cabin; the guide hides that line until then.
  coords: null as null | { lat: number; lon: number },
  elevation: '1,800 ft',
  sleeps: 5,
  checkIn: '[check-in time]',
  checkOut: '11 AM',
  minNights: 2,
  rating: { score: '4.83', count: 54, label: 'Guest favorite' }, // from Airbnb, 8 Dec 2026
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.street}, ${site.address.city}, ${site.address.state}`,
)}`;

// Reels live in /public/reels. Short, muted, looping clips (8 to 15 s, H.264 MP4,
// 1920 wide, under ~4 MB) with a still poster from the same clip. Until a clip
// is set, the matching photo below (or its placeholder) fills the frame.
export const reels: Record<string, { src: string | null; poster: string | null; label: string }> = {
  home: { src: null, poster: null, label: 'Holly Creek from the bridge, early morning' },
  cabin: { src: null, poster: null, label: 'Walking in the front door to the loft ladder' },
  country: { src: null, poster: null, label: 'The gravel road in, windows down' },
};

// Photos live in /public/photos. Drop a file in with this name and it
// replaces the placeholder. Until then the page shows a labeled frame.
export const photos: Record<string, { src: string | null; alt: string }> = {
  hero: { src: null, alt: 'The cabin from across Holly Creek' },
  creek: { src: null, alt: 'Holly Creek running a few feet from the cabin' },
  porch: { src: null, alt: 'The porch facing the creek' },
  bridge: { src: null, alt: 'The roofed bridge over Holly Creek' },
  loft: { src: null, alt: 'The king loft under the A-frame peak' },
  bunks: { src: null, alt: 'The bunk room' },
  smores: { src: null, alt: 'The s’mores kit left for arriving guests' },
  country: { src: null, alt: 'Ridges of the Cohutta Wilderness' },
  bearCreekOverlook: { src: null, alt: 'Bear Creek Overlook in October' },
  conasauga: { src: null, alt: 'Lake Conasauga' },
  trout: { src: null, alt: 'A wild rainbow from Holly Creek' },
  kidsCreek: { src: null, alt: 'Kids in the creek, seen from the rocking chair' },
  morning: { src: null, alt: 'Fog on Holly Creek in the morning' },
  falls: { src: null, alt: 'Barnes Creek Falls' },
  stones: { src: null, alt: 'A salamander under a creek stone' },
  record: { src: null, alt: 'The record player and the cabin library' },
  night: { src: null, alt: 'The cabin lit up at night from the bridge' },
  road: { src: null, alt: 'The gravel forest road on the way in' },
};
