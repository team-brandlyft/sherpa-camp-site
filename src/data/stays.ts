// "Stay near" pages, rebuilt at the old Lovable site's addresses (Dec 2026)
// so whatever those URLs earned in search carries over. Each page has to stand
// on its own facts. Same rule as the field notes: every line is Javi's own
// fact, an agency fact with its source, or a Mapbox distance. Never guessed.

export interface Stay {
  slug: string;
  place: string; // the place the page is about, for schema
  title: string;
  seoTitle: string;
  description: string;
  kicker: string;
  photo: string;
  lede: string;
  sections: { h: string; body: string[] }[];
  facts: [string, string][];
  links: { label: string; href: string; note?: string }[];
  map: { kind: 'area'; view: string } | { kind: 'country' };
}

export const stays: Stay[] = [
  {
    slug: 'cabin-near-lake-conasauga',
    place: 'Lake Conasauga',
    title: 'A Cabin near Lake Conasauga',
    seoTitle: 'Cabin near Lake Conasauga | Sherpa Camp on Holly Creek',
    description:
      'Sherpa Camp is one cabin on Holly Creek, about nine miles and 35 minutes below Lake Conasauga, the highest lake in Georgia. Seasons, the winter road gate, and the drive.',
    kicker: 'Lake Conasauga',
    photo: 'conasauga',
    lede: 'Lake Conasauga is about nine miles above the cabin by gravel forest road, roughly 35 minutes. Swim up there in the afternoon and sleep down on Holly Creek, with a real bed, a kitchen and the creek at the bottom of the porch steps.',
    sections: [
      {
        h: 'The lake',
        body: [
          'At over 3,150 feet, Lake Conasauga is the highest lake in Georgia. The Civilian Conservation Corps built it in 1940, and the Forest Service has kept a campground, a picnic area and a swimming area on its shore for generations. A flat trail loops around the water. In October the maples around it go red, and the lake holds the color like a dish.',
        ],
      },
      {
        h: 'When you can go',
        body: [
          'The Forest Service opens the recreation area in mid-April, sometimes later because of water leaks, and closes it after October 31. The road up is gated from December 29 to March 1. On a clear winter day you can park at the gate and walk or ride in. Check <a href="/whats-open/">what’s open this month</a> before you drive up.',
        ],
      },
      {
        h: 'Staying below it',
        body: [
          'Sherpa Camp is one cabin on Holly Creek, inside the national forest at the foot of the Cohutta Wilderness. It sleeps five, in a king loft and a bunk room, and you can hear the creek from the beds. The lake in the morning and the creek in the afternoon is a fair day’s work for anyone, and most children will tell you it is not work at all.',
        ],
      },
    ],
    facts: [
      ['Drive from the cabin', 'About 9 miles and 35 minutes on gravel forest roads'],
      ['Recreation area season', 'Mid-April, possibly later, through October 31 (U.S. Forest Service)'],
      ['Road to the lake', 'Gated December 29 to March 1'],
      ['Elevation', 'The lake is over 3,150 feet. The cabin sits at 1,800.'],
    ],
    links: [
      { label: 'Lake Conasauga: The Highest Water in Georgia', href: '/field-notes/lake-conasauga/', note: 'Our field note' },
      { label: 'What’s open in the western Cohuttas', href: '/whats-open/', note: 'Road and campground status' },
      { label: 'Lake Conasauga on Cohutta Wilderness Trails', href: 'https://cohuttawildernesstrails.com/destinations/lake-conasauga', note: 'Our trail guide' },
      { label: 'U.S. Forest Service, Lake Conasauga', href: 'https://www.fs.usda.gov/r08/chattahoochee-oconee/recreation/lake-conasauga' },
    ],
    map: { kind: 'area', view: 'conasauga' },
  },
  {
    slug: 'cabin-near-pinhoti-trail',
    place: 'Mulberry Gap and the Pinhoti Trail',
    title: 'A Cabin near Mulberry Gap and the Pinhoti',
    seoTitle: 'Cabin near Mulberry Gap and the Pinhoti Trail | Sherpa Camp',
    description:
      'A cabin on Holly Creek about five minutes from Mulberry Gap and 15 to 20 minutes from the Bear Creek trailhead, for riders on the Pinhoti and Bear Creek. Where bikes go, and where they can’t.',
    kicker: 'Mountain biking',
    photo: 'country',
    lede: 'Mulberry Gap is about five minutes from the cabin. The Bear Creek trailhead is 15 to 20. The Pinhoti runs through the same mountains. Ride all day, then come back to one quiet cabin on Holly Creek and leave the bikes on the porch.',
    sections: [
      {
        h: 'Mulberry Gap',
        body: [
          'Mulberry Gap is the mountain bike basecamp of this valley, about five minutes up the road. The little store sells drinks, snacks and firewood and closes around 5 PM. They cook breakfast and dinner if you call ahead. We send our guests up there for breakfast, and now and then they send a rider down to us who wants a cabin of their own.',
        ],
      },
      {
        h: 'Bear Creek',
        body: [
          'Bear Creek Trail sits outside the wilderness, so it is open to bikes. The Forest Service gives the outer loop as 6.7 miles and the lower loop as 3, and rates it moderate for stream fords, narrow tread and a few steep pitches. Less than a mile in, you pass the <a href="/field-notes/bear-creek-gennett-poplar/">Gennett Poplar</a>. It is worth getting off the bike for.',
        ],
      },
      {
        h: 'The Pinhoti',
        body: [
          'The Pinhoti crosses the road at Mulberry Gap on Section 29, which runs 9.6 miles from Cohutta Overlook on Georgia 52, over Turkey Mountain, to Holly Creek Gap. Sections 30 and 31 carry on to the trail’s end at the Benton MacKaye. Mileage and climbing for all four nearby sections are in <a href="/field-notes/pinhoti-trail-near-mulberry-gap/">our Pinhoti guide</a>.',
        ],
      },
      {
        h: 'Where bikes can’t go',
        body: [
          'The Cohutta Wilderness itself is closed to bikes, as every designated wilderness is. Emery Creek Trail is hikers only too. Those are walking days.',
        ],
      },
      {
        h: 'Back at the cabin',
        body: [
          'Bikes stay under the deck or on the porch, never inside. The creek runs at the bottom of the steps, cold enough to count as recovery. Cell service drops before you reach the cabin, and Starlink picks it back up once you are there.',
        ],
      },
    ],
    facts: [
      ['Mulberry Gap', 'About 5 minutes'],
      ['Bear Creek trailhead', 'About 4.6 miles, 15 to 20 minutes'],
      ['Bikes at the cabin', 'Under the deck or on the porch, never inside'],
      ['Sleeps', 'Five, in a king loft and a bunk room'],
    ],
    links: [
      { label: 'Riding from Camp: Bear Creek, the Pinhoti, and the Case for a Real Basecamp', href: '/field-notes/riding-from-camp/', note: 'Our field note' },
      { label: 'The Pinhoti from Camp: Ramhurst to the Benton MacKaye', href: '/field-notes/pinhoti-trail-near-mulberry-gap/', note: 'Our Pinhoti guide' },
      { label: 'The Gennett Poplar: Bear Creek Trail from Camp', href: '/field-notes/bear-creek-gennett-poplar/', note: 'Our field note' },
      { label: 'Bear Creek Trail on Cohutta Wilderness Trails', href: 'https://cohuttawildernesstrails.com/trails/bear-creek-trail', note: 'Mileage and maps in our trail guide' },
    ],
    map: { kind: 'area', view: 'hiking' },
  },
  {
    slug: 'cabin-near-fort-mountain-state-park',
    place: 'Fort Mountain State Park and Chatsworth, Georgia',
    title: 'A Cabin near Fort Mountain and Chatsworth',
    seoTitle: 'Cabin near Fort Mountain and Chatsworth, GA | Sherpa Camp',
    description:
      'Sherpa Camp is a cabin in the national forest on the Murray County side of the Cohuttas, 25 to 30 minutes from Chatsworth and about 40 from Fort Mountain State Park and its old stone wall.',
    kicker: 'Murray County',
    photo: 'fortWall1972',
    lede: 'Sherpa Camp sits in the national forest on the Murray County side of the Cohuttas, about 25 to 30 minutes up from Chatsworth. Fort Mountain State Park is about 40 minutes away. Spend the day at the old stone wall and come home to Holly Creek.',
    sections: [
      {
        h: 'Fort Mountain',
        body: [
          'Fort Mountain State Park has overlooks, a small lake and forgiving trails, and near the summit an 855-foot wall of loose stone that nobody has satisfactorily explained. Theories are plentiful. Evidence is not. It is a state park, so there is a parking fee.',
        ],
      },
      {
        h: 'Georgia 52',
        body: [
          'Georgia 52 between Chatsworth and Ellijay climbs over Fort Mountain with long views east across the Cohuttas. In fall, leave early and stop often. The light goes off the ridges sooner than you expect.',
        ],
      },
      {
        h: 'Chatsworth',
        body: [
          'Chatsworth is the Murray County seat, and the cabin sits in the same county, up in the national forest. It is the last stop for groceries and gas if you come from the north or west. There is no store on the way up the mountain, so buy what you need in town.',
        ],
      },
      {
        h: 'The cabin',
        body: [
          'Sherpa Camp is one cabin on Holly Creek at the foot of the Cohutta Wilderness. It sleeps five, in a king loft and a bunk room, with a camp library, a fire ring and a roofed bridge over the creek. Ellijay is 25 to 30 minutes the other way, so you can take the state park one day and the apple houses the next.',
        ],
      },
    ],
    facts: [
      ['Fort Mountain State Park', 'About 14 miles, roughly 40 minutes'],
      ['Chatsworth', 'About 14 miles, 25 to 30 minutes, down Old CCC Camp Road'],
      ['Ellijay', '25 to 30 minutes'],
      ['Groceries', 'Buy them in Chatsworth or Ellijay before you start up'],
    ],
    links: [
      { label: 'Explore the country: hiking, drives and towns', href: '/the-country/#towns', note: 'Our guide to the area' },
      { label: 'A Few Good Days', href: '/a-few-good-days/', note: 'Itineraries from the cabin' },
      { label: 'Before You Come', href: '/before-you-come/', note: 'The drive in and what to bring' },
    ],
    map: { kind: 'country' },
  },
];
