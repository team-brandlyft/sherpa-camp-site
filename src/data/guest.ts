// Guest guide content. Drive times are Javi's published figures where he
// has them; everything else stays in [brackets] until confirmed.

export interface Pick {
  name: string;
  kind: string;
  blurb: string;
  drive: string;
  maps?: string;
  photo?: string;
  goodFor?: string;
}

const m = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const picks: { title: string; intro: string; items: Pick[] }[] = [
  {
    title: 'Close to the cabin',
    intro: 'Five to fifteen minutes. Back by lunch.',
    items: [
      { name: 'Barnes Creek Falls', kind: 'Waterfall', blurb: 'The easy one. Short access, small legs welcome, and a good first outing on arrival day.', drive: 'About 5 min', maps: m('Barnes Creek Falls, Chatsworth, GA'), goodFor: 'Kids' },
      { name: 'Holly Creek picnic area', kind: 'Swimming hole', blurb: 'A bigger pool downstream that kids can manage. Busy with families on summer weekends, quiet the rest of the year.', drive: 'About 15 min', maps: m('Holly Creek picnic area, Chatsworth, GA'), goodFor: 'Kids' },
      { name: 'Bear Creek Overlook', kind: 'Overlook', blurb: 'The long view down the valley, best in October and on clear winter mornings.', drive: 'About 8 min', maps: m('Bear Creek Overlook, Ellijay, GA') },
      { name: 'Bear Creek Trail and the Gennett Poplar', kind: 'Trail', blurb: 'A tulip poplar roughly twenty feet around, left standing when the loggers took everything else. Hike it or ride the loop.', drive: 'About 15 min', maps: m('Bear Creek Trailhead, Ellijay, GA') },
      { name: 'Mulberry Gap', kind: 'Provisions', blurb: 'Firewood, drinks and snacks at the little store, which closes around 5 PM. Homemade breakfast and dinner if you call ahead: 770.769.5514.', drive: 'About 5 min', maps: m('Mulberry Gap, Ellijay, GA') },
    ],
  },
  {
    title: 'Worth the drive',
    intro: 'A half day or a full one.',
    items: [
      { name: 'Lake Conasauga', kind: 'Lake', blurb: 'Georgia’s highest lake, dug by the CCC in 1940, with a swimming beach and the flat Songbird Trail. The road closes December 29 and reopens March 1.', drive: 'About 35 min', maps: m('Lake Conasauga Recreation Area, GA'), goodFor: 'Summer' },
      { name: 'Emery Creek Falls', kind: 'Waterfall', blurb: 'Down the same road as camp. The upper falls is about three miles in, with more than a dozen creek crossings. Plan on wet feet.', drive: 'About 15 min', maps: m('Emery Creek Trailhead, Chatsworth, GA') },
      { name: 'Fort Mountain State Park', kind: 'State park', blurb: 'The 855-foot stone wall nobody has explained, plus overlooks, a small lake and forgiving trails. State park parking fee applies.', drive: 'About 40 min', maps: m('Fort Mountain State Park, Chatsworth, GA') },
      { name: 'Downtown Ellijay', kind: 'Town', blurb: 'Apple houses on Highway 52 in September and October, and the square the rest of the year.', drive: 'About 25 min', maps: m('Downtown Ellijay, GA') },
      { name: 'Roo Mountain Vineyard', kind: 'Wine', blurb: 'A patio with the mountains on the other side of the glass.', drive: 'About 45 min', maps: m('Roo Mountain Vineyard, Ellijay, GA') },
    ],
  },
];

export const plans = [
  {
    title: 'A morning for small legs',
    sub: 'Creek shoes, snacks, and back for a nap.',
    color: 'var(--mustard)',
    steps: [
      ['Breakfast', 'Coffee on the porch while the kids find the creek, which takes them about four minutes.'],
      ['Mid-morning', 'Barnes Creek Falls, about five minutes down the road.'],
      ['Late morning', 'Holly Creek picnic area for the swimming hole in summer, or a slow walk along the road the rest of the year.'],
      ['Afternoon', 'Back at camp. Turn over stones in the creek and see who lives under them. Put everyone back where you found them.'],
      ['Evening', 'The s’mores kit is in the kitchen. Wood comes from Mulberry Gap, so get it before 5.'],
    ],
  },
  {
    title: 'A day on the trout water',
    sub: 'Half a day or a whole one on Holly Creek.',
    color: 'var(--navy)',
    steps: [
      ['Before you go', 'Georgia fishing license plus trout license, online through Georgia DNR. Buy them while you have Wi-Fi.'],
      ['Early', 'Start at the cabin. Fog on the water, a short rod, a quiet approach. Every fish on the property goes back.'],
      ['Midday', 'Lunch on the sandy beach by the bridge.'],
      ['Afternoon', 'Ask us where the water is fishing that week. We keep notes.'],
      ['Dusk', 'Fish the tails of the pools. Then the porch.'],
    ],
  },
  {
    title: 'The high road to Lake Conasauga',
    sub: 'Summer and fall. A cooler of sandwiches and a tank of nothing.',
    color: 'var(--forest-2)',
    steps: [
      ['Check first', 'The lake road closes December 29 and reopens March 1. Ask us about conditions before you go.'],
      ['Morning', 'Drive up the forest road. Slower than the mileage suggests, which is correct.'],
      ['Midday', 'Swim, picnic, then walk the flat Songbird Trail through the beaver-pond bottom.'],
      ['Afternoon', 'Climb toward Grassy Mountain. The tower is closed to visitors, the trail is open, and the blueberries ripen in late July and August.'],
      ['Supper', 'Back at camp before dark. Deer own the road after dusk.'],
    ],
  },
  {
    title: 'Bear Creek by bike or boot',
    sub: 'For the ones who came to be tired.',
    color: 'var(--oxblood)',
    steps: [
      ['Morning', 'Bear Creek trailhead, about 15 minutes. Take the spur to the Gennett Poplar.'],
      ['Lunch', 'Mulberry Gap, about 5 minutes. Call ahead for meals: 770.769.5514.'],
      ['Afternoon', 'Pinhoti singletrack if the legs allow. Ask us about current conditions first.'],
      ['After', 'Wash off at the creek, which doubles as an ice bath. Grill on the deck.'],
    ],
  },
];

export const notebook = [
  'A salamander under a creek stone',
  'A crawdad, caught and let go',
  'A trout holding in the current',
  'A hellgrammite (ask a grown-up first)',
  'Fog on the creek before nine',
  'An owl calling after dark',
  'A deer on the forest road',
  'The bridge from the middle of the creek',
  'Every light out and the stars over the fire pit',
  'One book from the cabin library',
  'A rhododendron leaf as big as your hand',
  'A sound you can only hear from the loft',
];

export const checkout = [
  'Tie trash bags off and leave them in the bin inside, or wrapped snugly in the dining room. Never outside.',
  'Haul a bag out with you if you can. We’re grateful, and there’s no pressure.',
  'Clear the fridge and the wine cooler.',
  'Wash the dishes.',
  'Turn off the A/C, the heaters and the propane fireplace.',
  'Leave used towels in the tub or on the bathroom floor.',
  'Close and lock the windows.',
  'If you used the fire pit, make sure it is fully out.',
  'Leave the key inside the cabin.',
];
