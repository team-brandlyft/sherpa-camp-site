// Guest words, copied verbatim from the Airbnb listing's public reviews
// (read 9 Dec 2026). Excerpts only, never edited; first name and month.
// Spelling and capitals are the guest's own. Add or swap from the listing.
export type Review = { quote: string; name: string; when: string; tag: string };

export const reviews: Record<string, Review> = {
  porch: { quote: 'We spent hours on the porch listening to the creek.', name: 'Karena', when: 'September 2026', tag: 'porch' },
  sleep: { quote: 'We got some of the best sleep of our lives at the Sherpa Camp.', name: 'Adam', when: 'September 2026', tag: 'sleep' },
  bridge: { quote: 'It has a creek that runs right past the front porch and a small covered bridge that has seating that straddles the creek. My boys loved finding crawfish and minnows in it.', name: 'Chelsea', when: 'October 2026', tag: 'creek' },
  rain: { quote: 'We loved hiking, sitting around the fire, and listening to the rain on the roof.', name: 'Devan', when: 'September 2025', tag: 'rain' },
  muddy: { quote: 'We left with muddy shoes, happy kids, and memories we’ll be talking about for years.', name: 'Jesi', when: 'July 2026', tag: 'family' },
  coffee: { quote: 'I enjoyed sipping my coffee in the rocking chair while being able to watch my kids play in the creek.', name: 'Hayley', when: 'July 2025', tag: 'porch' },
  daylight: { quote: 'This is definitely a get there in the daylight kind of place.', name: 'Stacie', when: 'August 2026', tag: 'road' },
  record: { quote: 'I loved the Hawaiian record best. My husband and I stole a lil dance to it while our son showered.', name: 'Stacie', when: 'August 2026', tag: 'cabin' },
  kitchen: { quote: 'Had a nice kitchen with an awesome gas stove, stocked with pots, pans, utensils, coffee, oil, and sundries', name: 'Neale', when: 'July 2025', tag: 'kitchen' },
  marshmallows: { quote: 'Our little girls loved the record player and roasting marshmallows at the fire pit!!', name: 'Sara', when: 'October 2025', tag: 'family' },
  mulberry: { quote: 'Great breakfast right up the road at mulberry gap. We got up and ate breakfast there every morning.', name: 'Alex', when: 'September 2026', tag: 'country' },
  snow: { quote: 'The location was very remote, up an unpaved mountain road, but our Honda Pilot handled it fine, even in the snow.', name: 'Chelsea', when: 'March 2026', tag: 'winter' },
  bunk: { quote: 'Our daughter’s favorite parts were the bunk bed (approved comfy) and the peaceful creek right in the front yard.', name: 'Chelsea', when: 'March 2026', tag: 'cabin' },
  cold: { quote: 'We picked the coldest week of the year to come and it was so cold.', name: 'Robert', when: 'December 2025', tag: 'winter' },
  fireflies: { quote: 'We had our 3 and 6 year old who loved catching fish and salamanders in the creek. We also caught fire flies at night.', name: 'Alexis', when: 'June 2026', tag: 'summer' },
  june: { quote: 'This was a wonderful escape from the FL heat with a high of 74 in late June!', name: 'Amber', when: 'June 2025', tag: 'summer' },
  gps: { quote: 'If you have GPS on before you lose signal, it WiLL take you to the cabin.', name: 'Noelle', when: 'June 2026', tag: 'road' },
  gravel: { quote: 'Also, be sure you’re in a vehicle that you’re ok with driving through several miles of gravel and potholes', name: 'Lindsey', when: 'April 2026', tag: 'road' },
  rough: { quote: 'The drive to the cabin was beautiful, but rough and long.', name: 'Amy', when: 'November 2026', tag: 'road' },
  wifi: { quote: 'Internet worked perfectly. Surprisingly very fast for satellite.', name: 'Eli', when: 'July 2025', tag: 'cabin' },
  doors: { quote: 'besides the bathroom, there are no doors in this cabin so prepare for close quarters and the need to be quiet after bedtime.', name: 'Chelsea', when: 'March 2026', tag: 'cabin' },
  chimes: { quote: 'the creek and wind chimes are so peaceful.', name: 'Ashleigh', when: 'June 2026', tag: 'porch' },
};
