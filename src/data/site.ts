// One place for the facts. Anything in [brackets] is unconfirmed:
// fill it in here and every page picks it up.

export const site = {
  name: 'Sherpa Camp',
  fullName: 'Sherpa Camp Ellijay',
  url: 'https://sherpacampellijay.com',
  airbnb: 'https://www.airbnb.com/rooms/1178587865414614664',
  instagram: 'https://www.instagram.com/sherpacampellijay/',
  instagramHandle: '@sherpacampellijay',
  // Street address is private (Javi, Dec 2026). Only the guest guide,
  // behind the guest code, may show street and zip.
  address: {
    street: '11825 Old CCC Camp Road',
    city: 'Chatsworth',
    state: 'GA',
    zip: '30705', // Mapbox parcel geocode, Dec 2026 (Chatsworth).
  },
  // Pin for the guest guide's sunset and weather line. Leave null until
  // Javi drops a pin at the cabin; the guide hides that line until then.
  coords: { lat: 34.81893, lon: -84.59922 } as null | { lat: number; lon: number }, // Mapbox parcel point
  elevation: '1,800 ft',
  sleeps: 5,
  checkIn: '3 PM', // Airbnb listing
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
  heroHome: { src: '/photos/heroHome.webp', alt: 'The cabin from across Holly Creek', pos: '50% 50%' },
  hero: { src: '/photos/hero.webp', alt: 'The cabin from across Holly Creek', pos: '50% 40%' },
  mainRoom: { src: '/photos/mainRoom.webp', alt: 'The main room: green sofa, leather chairs, the flag and the stove', pos: '50% 60%' },
  kitchen: { src: '/photos/kitchen.webp', alt: 'The kitchen: green cabinets, butcher-block counters, a gas range and a Smokey Bear sign' },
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
  falls: { src: '/photos/barnesFalls.webp', alt: 'Barnes Creek Falls in fog, the boardwalk above the cascades' },
  hollyAngler: { src: '/photos/hollyAngler.webp', alt: 'Fishing Holly Creek above the cabin' },
  hollyGorge: { src: '/photos/hollyGorge.webp', alt: 'Holly Creek Gorge, downstream of the cabin, under rhododendron' },
  tulipPlate: { src: '/plates/tulip-tree-1819.webp', alt: 'Tulip tree, the species of the Gennett Poplar: flower, leaves and seed cone. Plate by Pierre-Joseph Redouté, 1801–1819', pos: '50% 35%' },
  cohuttaFalls1974: { src: '/archive/cohutta-falls-1974.webp', alt: 'An unnamed waterfall in the Cohutta management area, 1974. Joe Cullens, Georgia Department of Natural Resources' },
  fortWall1972: { src: '/archive/fort-wall-1972.webp', alt: 'The stone wall on Fort Mountain, 1972. Allen R. Coggins, Georgia Department of Natural Resources' },
  overlook1968: { src: '/archive/overlook-52-1968.webp', alt: 'An area manager scanning the Cohutta Mountains from an overlook on Georgia 52 outside Ellijay, 1968. Ted Borg, Georgia Game and Fish Commission' },
  shadowFalls: { src: '/photos/shadowFalls.webp', alt: 'Shadow Falls on the South Fork of the Jacks River' },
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
  foggyCabin: { src: '/photos/foggyCabin.webp', alt: 'The cabin in fog among autumn trees, chairs by the fire ring', pos: '50% 55%' },
  livingLamp: { src: '/photos/livingLamp.webp', alt: 'The main room by lamplight: leather chair, green sofa, a woven rug and the bookshelf', pos: '50% 60%' },
  livingRoom: { src: '/photos/livingRoom.webp', alt: 'The main room under the pine ceiling, sofa and chairs around a low table' },
  reading: { src: '/photos/reading.webp', alt: 'Chairs and a floor lamp in the corner of the main room' },
  dining: { src: '/photos/dining.webp', alt: 'The round dining table under a ceiling fan, seen through a doorway' },
  shelf: { src: '/photos/shelf.webp', alt: 'The camp library shelf under the Benton MacKaye Trail sign, old magazines in a basket, the dining room beyond' },
  loftView: { src: '/photos/loftView.webp', alt: 'The main room seen from the loft rail: the woven rug, the low table and the leather chairs' },
  deckShed: { src: '/photos/deckShed.webp', alt: 'From the deck in summer: Holly Creek below and an old shed in the green woods' },
  binoculars: { src: '/photos/binoculars.webp', alt: 'Binoculars and a field bag hanging on a topographic map' },
  loftBed: { src: '/photos/loftBed.webp', alt: 'The king bed in the loft under the A-frame rafters' },
  bunkTwin: { src: '/photos/bunkTwin.webp', alt: 'A made-up bunk under an old poster in the bunk room' },
  duskCabin: { src: '/photos/duskCabin.webp', alt: 'The cabin at dusk with one window lit, firewood stacked under the porch', pos: '50% 45%' },
  ferns: { src: '/photos/ferns.webp', alt: 'Ferns on the forest floor beside the cabin' },
  springCreek: { src: '/photos/springCreek.webp', alt: 'Holly Creek running clear under green trees' },
  summerCreek: { src: '/photos/summerCreek.webp', alt: 'Sun and shade on the creek stones in summer' },
  fireRing: { src: '/photos/fireRing.webp', alt: 'The cabin from the stone fire ring in summer' },
  deck: { src: '/photos/deck.webp', alt: 'Adirondack chairs on the deck by the cabin door' },
  autumnCabin: { src: '/photos/autumnCabin.webp', alt: 'The cabin and the roofed bridge among rhododendron in autumn' },
  troutHand: { src: '/photos/troutHand.webp', alt: 'A small trout in an open hand, about to go back in the water' },
  kitchenSink: { src: '/photos/kitchenSink.webp', alt: 'The kitchen counter with green cabinets and a drinks cooler' },
  mapHall: { src: '/photos/mapHall.webp', alt: 'A large national forest map framed in the hallway' },
  bath: { src: '/photos/bath.webp', alt: 'The bathroom: a pressed fern framed by the sink, dark towels on the shelves, and the tub behind the curtain' },
  campSign: { src: '/photos/campSign.webp', alt: 'The Sherpa Camp sign at the driveway, with ferns and flowers below it' },
  snowFire: { src: '/photos/snowFire.webp', alt: 'Snow on the fire ring and Adirondack chairs, the cabin and the roofed bridge in the falling snow' },
  snowChairs: { src: '/photos/snowChairs.webp', alt: 'Two snow-covered Adirondack chairs by the fire ring, the cabin beyond' },
  creekCascade: { src: '/photos/creekCascade.webp', alt: 'Holly Creek spilling over a ledge into a clear pool, autumn leaves on the stones' },
  creekAutumn: { src: '/photos/creekAutumn.webp', alt: 'Holly Creek in late autumn, running shallow over leaves and stones' },
  deckAutumn: { src: '/photos/deckAutumn.webp', alt: 'The deck and stairs above Holly Creek in low autumn light' },
  creekLeaves: { src: '/photos/creekLeaves.webp', alt: 'Holly Creek under rhododendron, fallen leaves in the shallows' },
  greenWoods: { src: '/photos/greenWoods.webp', alt: 'A path through green summer woods toward the cabin' },
};
