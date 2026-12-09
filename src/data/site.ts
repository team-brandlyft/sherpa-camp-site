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
export const photos: Record<string, { src: string | null; alt: string; pos?: string }> = {
  hero: { src: '/photos/hero.webp', alt: 'The cabin from across Holly Creek', pos: '50% 40%' },
  mainRoom: { src: '/photos/mainRoom.webp', alt: 'The main room: green sofa, leather chairs, the flag and the stove', pos: '50% 60%' },
  kitchen: { src: '/photos/kitchen.webp', alt: 'The kitchen, with butcher-block counters and a gas range' },
  porch: { src: '/photos/porch.webp', alt: 'Rocking chairs on the porch above the creek' },
  bridge: { src: '/photos/bridge.webp', alt: 'The roofed bridge over Holly Creek' },
  loft: { src: '/photos/loft.webp', alt: 'The king loft under the A-frame peak' },
  night: { src: '/photos/night.webp', alt: 'The king bed in the loft, made up for the night' },
  bunks: { src: '/photos/bunks.webp', alt: 'The bunk room' },
  smores: { src: '/photos/smores.webp', alt: 'The fire pit ring and chairs by the cabin' },
  fire: { src: '/photos/fire.webp', alt: 'A fire going in the grill beside the cabin' },
  country: { src: '/photos/country.webp', alt: 'Blue ridgelines on a clear fall day' },
  autumn: { src: '/photos/autumn.webp', alt: 'The roofed bridge and the cabin in autumn' },
  bearCreekOverlook: { src: null, alt: 'Bear Creek Overlook in October' },
  conasauga: { src: '/photos/conasauga.webp', alt: 'Lake Conasauga in fall color' },
  trout: { src: '/photos/trout.webp', alt: 'A trout in the landing net' },
  kidsCreek: { src: '/photos/kidsCreek.webp', alt: 'Holly Creek beside the cabin' },
  morning: { src: '/photos/morning.webp', alt: 'Fog on the creek on an autumn morning' },
  falls: { src: '/photos/falls.webp', alt: 'A hiker climbing beside Barnes Creek Falls' },
  stones: { src: '/photos/stones.webp', alt: 'A salamander on a leaf by the creek' },
  record: { src: '/photos/record.webp', alt: 'The record player under the Benton MacKaye Trail sign' },
  road: { src: '/photos/road.webp', alt: 'The gravel forest road on the way in' },
  mist: { src: '/photos/mist.webp', alt: 'The roofed bridge over Holly Creek on a misty autumn morning', pos: '50% 62%' },
  coffee: { src: '/photos/coffee.webp', alt: 'Mugs on the shelf above the coffee maker' },
  books: { src: '/photos/books.webp', alt: 'A stack of field guides and books under a set of antlers' },
  mapwall: { src: '/photos/mapwall.webp', alt: 'A national forest map framed on the cabin wall' },
  trail: { src: '/photos/trail.webp', alt: 'A footpath through the woods by the cabin' },
  porchRain: { src: '/photos/porchRain.webp', alt: 'The covered porch, looking out into the trees' },
  stove: { src: '/photos/stove.webp', alt: 'The propane fireplace under the flag in the main room' },
  creekFall: { src: '/photos/creekFall.webp', alt: 'Holly Creek in late autumn, leaves on the stones' },
  roadFall: { src: '/photos/roadFall.webp', alt: 'The gravel road in, in autumn', pos: '50% 70%' },
};
