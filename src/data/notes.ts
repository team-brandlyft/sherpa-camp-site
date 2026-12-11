// Field notes, ported from the Lovable site (Dec 2026) with the facts
// corrected: no hot tub, no soapstone stove, sleeps five, Grassy Mountain
// tower closed to visitors. Paragraph strings may contain <b> and <i>.

export interface Note {
  slug: string;
  title: string;
  /** Shorter title for the browser tab and search results. */
  seoTitle?: string;
  kicker: string;
  description: string;
  date?: string;
  minutes: number;
  photo: string;
  section: 'Natural history' | 'Regional history' | 'Seasonal observations' | 'Local recreation';
  body: string[];
  // The field-note format (SEO plan, Dec 2026). Every line here is either
  // Javi's own fact or an agency notice with its source. Never guessed.
  drive?: string;
  access?: { checked: string; lines: string[]; sources: { label: string; url: string }[] };
  trail?: { label: string; url: string };
}

export const notes: Note[] = [
  {
    slug: 'barnes-creek-falls',
    title: 'Barnes Creek Falls: Five Minutes from the Porch',
    kicker: 'Waterfalls',
    description:
      'Barnes Creek Falls is a 15-foot roadside waterfall about five minutes by car from Sherpa Camp, with a picnic table and an easy approach for small children.',
    date: '2026-12-11',
    minutes: 2,
    photo: 'falls',
    section: 'Local recreation',
    drive: 'About 5 minutes by car from the cabin.',
    access: { checked: '2026-12-11', lines: [
      'A roadside waterfall with a picnic table and a short, easy approach.',
      'Georgia DNR closed Old CCC Camp Road (Forest Service Road 18) to through traffic from September 8, 2026 while crews paved the stretch along Holly Creek. The paving is finished and the road is open, by our own note from the cabin on December 11, 2026.',
    ], sources: [{ label: 'Georgia DNR, Cohutta WMA', url: 'https://georgiawildlife.com/cohutta-wma' }] },
    body: [
      'Barnes Creek Falls is the first place we send families. It is about five minutes down the road from the cabin by car, it drops roughly fifteen feet, and you can see it without lacing a boot. There is a picnic table. That is most of what you need to know.',
      'The water comes down in two threads over dark rock, with rhododendron crowding in from both sides and a wooden boardwalk above the drop. On a foggy morning the whole hollow goes grey and the falls are the loudest thing in it.',
      '<b>With small children.</b> The approach is short and easy, which is why it works for legs that are four years old. Stay off the rocks at the top of the falls. They are wetter and slicker than they look. Creek shoes beat bare feet here, as they do everywhere on this mountain.',
      '<b>When to go.</b> In summer, go before the heat of the day. After a hard rain the falls run fuller and the rocks run slicker. In winter the leaves are down and you can see the shape of the hollow.',
      'Pair it with the Holly Creek picnic area, the bigger swimming hole a short drive below the cabin, and you have a full day that never puts anyone in the car for long.',
    ],
  },
  {
    slug: 'bear-creek-gennett-poplar',
    title: 'The Gennett Poplar: Bear Creek Trail from Camp',
    seoTitle: 'Bear Creek Trail and the Gennett Poplar',
    kicker: 'Hiking',
    description:
      'Bear Creek Trail and the Gennett Poplar, a giant tulip poplar left standing in the Cohuttas: the two loops, bikes, wet crossings, and the drive from Sherpa Camp on Holly Creek.',
    date: '2026-12-11',
    minutes: 3,
    photo: 'tulipPlate',
    section: 'Local recreation',
    drive: 'About 4.6 miles and 15 to 20 minutes from the cabin on forest roads, by Gates Chapel Road and Bear Creek Road (Forest Service Road 241).',
    access: { checked: '2026-12-11', lines: [
      'Open year round, with no closures posted on the Forest Service trail page (last updated June 16, 2025).',
      'Rated moderate by the Forest Service, for stream fords, narrow tread and a few steep sections.',
      'Open to hikers and mountain bikers.',
      'Conasauga Ranger District: 706-695-6736.',
    ], sources: [{ label: 'U.S. Forest Service, Bear Creek Trail', url: 'https://www.fs.usda.gov/r08/chattahoochee-oconee/recreation/trails/bear-creek-trail' }] },
    trail: { label: 'Bear Creek Trail', url: 'https://cohuttawildernesstrails.com/trails/bear-creek-trail' },
    body: [
      'Bear Creek Trail runs through second-growth forest on the Ellijay side of the mountain, outside the designated wilderness, and less than a mile in it passes a tulip poplar the saws missed. The Forest Service calls it an immense, old-growth poplar standing alongside the trail. Most people know it as the Gennett Poplar. Our trail guide puts it at more than a hundred feet tall and about twenty feet around at the base. By most accounts it was left standing when the forest around it was cut, and everything near it has had about ninety years to grow back. It has not caught up.',
      '<b>The loops.</b> The Forest Service describes an outer loop of 6.7 miles from the lower trailhead and a lower loop of 3 miles for a shorter day. There is an upper trailhead too, with a half-mile spur down to the trail. Walking to the poplar and back is shorter than either loop, which makes it the obvious outing for anyone who wants the big tree without the big day.',
      '<b>Bikes.</b> Because the trail sits outside the wilderness, it is open to mountain bikes as well as hikers, and our guide notes heavy riding on weekends. On foot, a weekday morning is quieter. Expect riders on blind corners either way, and step aside on the descents.',
      '<b>Water.</b> The Forest Service lists stream fords on this trail. Creek shoes are worth carrying, and after hard rain every creek on this mountain rises faster than you would think.',
      '<i>The plate is a tulip tree, the Gennett Poplar’s species, by Pierre-Joseph Redouté, from Duhamel du Monceau’s Traité des arbres et arbustes, 1801–1819. New York Public Library.</i>',
    ],
  },
  {
    slug: 'emery-creek-falls',
    title: 'Emery Creek: Wet Feet and Two Waterfalls',
    seoTitle: 'Emery Creek Trail and Its Two Waterfalls',
    kicker: 'Hiking',
    description:
      'Emery Creek Trail from Holly Creek: two waterfalls, more than a dozen cold crossings, the climb toward Lake Conasauga, trailhead closures, and the drive from Sherpa Camp.',
    date: '2026-12-11',
    minutes: 3,
    photo: 'cohuttaFalls1974',
    section: 'Local recreation',
    drive: 'About 4.4 miles and 15 minutes from the cabin, west down Old CCC Camp Road.',
    access: { checked: '2026-12-11', lines: [
      'Georgia DNR posted intermittent closures at the Emery Creek Trailhead from September 8 through the end of December 2026, while crews expand and improve the parking area.',
      'Hikers only. No bikes or horses.',
      'Strenuous, with more than a dozen cold creek crossings.',
      'Conasauga Ranger District: 706-695-6736.',
    ], sources: [{ label: 'Georgia DNR, Cohutta WMA', url: 'https://georgiawildlife.com/cohutta-wma' }] },
    trail: { label: 'Emery Creek Trail', url: 'https://cohuttawildernesstrails.com/trails/emery-creek-trail' },
    body: [
      'Emery Creek Trail starts on Holly Creek a little over four miles downstream of the cabin and follows Emery Creek up toward the ridge below Lake Conasauga. It is outside the designated wilderness and open to hikers only, and it is not a dry-shoes walk. Our trail guide counts more than a dozen crossings, most of them in the first three miles. Some counts run to twenty. Nobody agrees, because nobody is counting carefully by the fourteenth.',
      '<b>The falls.</b> There are two. The upper falls is about three miles in, and that is where most people turn around. Past it the trail keeps climbing to the Ball Field camping area near Lake Conasauga. The Forest Service gives the trail as six miles one way. The whole thing gains 3,192 feet, and the round trip to the top runs about 13.5 miles.',
      '<b>The crossings.</b> Plan to get wet and dress for it. The water is cold most of the year, which is why summer and early fall are the season for this trail. After hard rain Emery and Holly Creek rise fast. Turn back early rather than late.',
      '<b>With small children.</b> The full trail is a strenuous day. The Holly Creek picnic area close by is the better outing for small legs, and <a href="/field-notes/barnes-creek-falls/">Barnes Creek Falls</a> gives you a waterfall without a single crossing.',
      '<i>The photograph is an unnamed waterfall in the Cohutta management area, printed in Outdoors in Georgia, May 1974. Joe Cullens, Georgia Department of Natural Resources, via the Digital Library of Georgia. The magazine does not say which falls it is.</i>',
    ],
  },
  {
    slug: 'pinhoti-trail-near-mulberry-gap',
    title: 'The Pinhoti from Camp: Ramhurst to the Benton MacKaye',
    seoTitle: 'Pinhoti Trail Sections 28 to 31, near Mulberry Gap',
    kicker: 'Pinhoti Trail',
    description:
      'The four Pinhoti Trail sections nearest Sherpa Camp, from Ramhurst over Turkey Mountain and past Mulberry Gap to the Benton MacKaye Trail: mileage, climbing, bikes, seasons and where to get on.',
    date: '2026-12-11',
    minutes: 4,
    photo: 'overlook1968',
    section: 'Local recreation',
    drive: 'Mulberry Gap, where Section 29 crosses the road, is about 5 minutes from the cabin.',
    access: { checked: '2026-12-11', lines: [
      'All four sections are outside the designated wilderness and open to bikes. Yield to hikers.',
      'Forest Service roads to the trailheads are gravel, gated in season, and mostly out of cell range.',
      'Creeks here rise fast after rain. Look at the water before you commit.',
      'Conasauga Ranger District: 706-695-6736.',
    ], sources: [
      { label: 'Section 28 on Cohutta Wilderness Trails', url: 'https://cohuttawildernesstrails.com/trails/pinhoti-section-28-ramhurst-to-cohutta-overlook' },
      { label: 'Section 29 on Cohutta Wilderness Trails', url: 'https://cohuttawildernesstrails.com/trails/pinhoti-section-29-cohutta-overlook-to-fs-90' },
    ] },
    trail: { label: 'Pinhoti Section 29', url: 'https://cohuttawildernesstrails.com/trails/pinhoti-section-29-cohutta-overlook-to-fs-90' },
    body: [
      'The Pinhoti climbs out of Alabama and finishes in these mountains, where it meets the Benton MacKaye Trail. The last four Georgia sections pass close to the cabin, and one of them crosses the road at Mulberry Gap, five minutes from our door. All four sit outside the designated wilderness, so they are open to bikes as well as boots. The figures below come from our trail guide, which has the maps.',
      '<b>Section 28, Ramhurst to Cohutta Overlook.</b> 18.2 miles one way, 3,215 feet of climbing, strenuous. This is the Chatsworth approach: it leaves the valley floor at Ramhurst and climbs steeply off the western escarpment into real mountains. A long middle stretch allows no camping, so plan water and mileage together. It is a fall-through-spring section. In summer it is hot and exposed.',
      '<b>Section 29, Cohutta Overlook to Forest Service Road 90.</b> 9.6 miles one way, 1,262 feet of climbing, moderate, and good all year. It starts at Cohutta Overlook on Georgia 52 outside Ellijay, climbs over Turkey Mountain on switchbacks with winter views back toward the Cohuttas, drops to Mulberry Gap and crosses the road there, then climbs to Holly Creek Gap. In spring look for nodding trillium and wild geranium, and mountain laurel after them.',
      '<b>Section 30, Forest Service Road 90 to Buddy Cove Gap.</b> 11 miles one way, moderate.',
      '<b>Section 31, Buddy Cove Gap to the Benton MacKaye Trail.</b> 3.1 miles, easy to moderate, and the end of the Pinhoti.',
      '<b>Getting on from camp.</b> Mulberry Gap is the easy door: Section 29 crosses the road there, and you can ride either way, toward Turkey Mountain or up toward Holly Creek Gap. Breakfast at Mulberry Gap first is a sound plan. Bear Creek, 15 to 20 minutes from the cabin, is the other good ride close by. See <a href="/field-notes/riding-from-camp/">Riding from Camp</a> and <a href="/cabin-near-pinhoti-trail/">staying near the Pinhoti</a>.',
      '<b>On the trail.</b> Expect two-way traffic on blind corners. Hikers have the right of way. Bikes stay under the deck or on the porch when you get back, never inside the cabin.',
      '<i>The photograph is an overlook on Georgia 52 outside Ellijay in 1968, from Georgia Game and Fish, May 1968. Ted Borg, Georgia Game and Fish Commission, via the Digital Library of Georgia. The magazine does not say which overlook.</i>',
    ],
  },
  {
    slug: 'a-creek-day-with-small-kids',
    title: 'A Creek Day with Small Kids',
    kicker: 'Families',
    description:
      'How to spend a whole day on Holly Creek with children under ten: what to pack, where the easy water is, what lives under the stones, and when to call it.',
    minutes: 4,
    photo: 'kidsCreek',
    section: 'Local recreation',
    drive: 'Holly Creek is at the bottom of the porch steps. Barnes Creek Falls is about 5 minutes by car. The Holly Creek picnic area, the bigger swimming hole, is a short drive below the cabin.',
    access: { checked: '2026-12-11', lines: [
      'Holly Creek runs past the cabin all year. It rises fast after hard rain.',
      'Georgia DNR lists intermittent closures at the Emery Creek Trailhead from September 8 through the end of December 2026.',
      'Georgia DNR closed Old CCC Camp Road (Forest Service Road 18) to through traffic from September 8, 2026 while crews paved the stretch along Holly Creek. The paving is finished and the road is open, by our own note from the cabin on December 11, 2026.',
    ], sources: [{ label: 'Georgia DNR, Cohutta WMA', url: 'https://georgiawildlife.com/cohutta-wma' }] },
    trail: { label: 'Holly Creek watershed', url: 'https://cohuttawildernesstrails.com/watershed/holly-creek' },
    body: [
      'Most families who come to Sherpa Camp spend the first hour of their stay in the same place, which is the creek in front of the porch. Nobody plans it. The car door opens, somebody hears the water, and the unpacking waits. This note is for the parents who want to make a whole day of it without driving anywhere.',
      '<b>Start with shoes.</b> Creek shoes for everyone, including the grown-ups who swear they will only watch. Holly Creek runs over smooth stones that turn slick where the moss grows, and the water is cold even in July. Bare feet do not last long. Pack a full change of clothes per child, and assume it will be needed before lunch.',
      '<b>The easy water.</b> By the cabin the creek is shallow enough for small children to wade, with a little sandy beach beside the bridge. It rises fast after a hard rain, so check it in the morning and keep the little ones close when it runs loud and brown. A grown-up in a rocking chair on the porch can see almost all of it, which is the whole idea.',
      '<b>What lives under the stones.</b> Lift a flat stone slowly, downstream side first, and wait for the silt to clear. Salamanders hide at the edges. Crawdads shoot backward out of the slower pools. Mayfly nymphs cling to the undersides of rocks in the riffles, and they only live in clean, cold water, so every one you find is a small report card for the creek. Look, then put the stone back the way you found it. Somebody lives there.',
      '<b>A fish, maybe.</b> Wild rainbows hold in the moving water, noses upstream. A child with a small spinning rod and a little patience has a fair chance, and a fish caught twenty steps from the porch tends to become the story of the whole trip. Every trout on the property goes back in the creek. Check Georgia’s current license rules for anyone old enough to need one.',
      '<b>When to leave the creek.</b> Around midday, when the cold has won. Barnes Creek Falls is five minutes down the road and easy on short legs. In summer the swimming hole at the Holly Creek picnic area is bigger and sunnier, and it fills with families on weekends. Either one makes a good hour before naps.',
      '<b>When to call it.</b> When the first child sits down on the bank without being asked. Then it is supper on the deck, the s’mores kit, and the fire. In early summer the fireflies come out over the water after dark, and the day ends where it started, at the creek, only now everyone is watching it from the porch.',
      'Print the <a href="/field-guide/">Creek Kids’ Field Guide</a> before you come. It has twelve things to find and room to draw them.',
    ],
  },
  {
    slug: 'when-the-cohuttas-turn',
    title: 'When the Cohuttas Turn: An Autumn Field Note',
    kicker: 'Autumn',
    description:
      'How fall arrives in the Cohutta Mountains: color moving down the ridges, apple season in Ellijay, cold-night fires, and the best weeks to be on Holly Creek.',
    date: '2025-03-14',
    minutes: 6,
    photo: 'autumn',
    section: 'Seasonal observations',
    drive: 'Lake Conasauga is about nine miles and 35 minutes from the cabin on gravel forest roads. Fort Mountain and the GA 52 overlooks are back down toward Chatsworth and Ellijay.',
    access: { checked: '2026-12-11', lines: [
      'The Forest Service lists the Lake Conasauga season as mid-April, possibly later because of water leaks, through October 31.',
      'The road up to the lake is gated from December 29 to March 1.',
      'Hickory Ridge and Rough Ridge trails in the Cohutta Wilderness have been closed since July 18, 2025 for storm blowdowns, with no reopening date.',
      'Hunting season is open on the surrounding forest in autumn. Wear orange on the trails.',
    ], sources: [{ label: 'U.S. Forest Service, Lake Conasauga', url: 'https://www.fs.usda.gov/r08/chattahoochee-oconee/recreation/lake-conasauga' }, { label: 'U.S. Forest Service trail alert', url: 'https://www.fs.usda.gov/r08/chattahoochee-oconee/alerts/hickory-ridge-71-and-rough-ridge-12-trails-closed-cohutta' }] },
    body: [
      'Fall comes to these mountains from the top down. The high ridges turn first, usually in early October, and the color slides downhill week by week until it reaches the valley floors near the end of the month and hangs on, some years, into the first days of November. The sourwoods go early and go crimson. The maples follow in orange. The oaks take their time and close out the season in bronze and rust, still holding leaves after everything else has quit. From the porch you can watch the whole procession move down the far ridge like a slow tide running in reverse.',
      '<b>What it means at camp.</b> Cold mornings, and fog on Holly Creek that burns off by nine. Frost on the boards of the bridge. The propane fireplace earns its keep, and fire pit evenings stretch longer under a sky that has finally gone clear. As the leaves come down, the ridgelines reappear and the view from the porch grows a little longer every week, which is the consolation autumn offers for ending.',
      '<b>Apple season.</b> Ellijay is Georgia’s apple capital and takes the title seriously. The orchards and apple houses along Highway 52 hit their stride in September and October, selling apples by the half-peck alongside fried pies that justify the drive on their own merits. The Georgia Apple Festival lands in mid-October and fills the town to the curbs. Our advice is to hit the apple houses on a weekday morning, load the car, and be back at the creek by lunch, while the rest of Georgia is still circling for parking.',
      '<b>On the water.</b> Fall is a quietly excellent season on the creek. The summer crowds thin out of the forest, the water cools, the trout feed hard ahead of winter, and the browns put on their spawning colors, copper and gold like the hillsides above them. If you fish, bring the rod. If you do not, bring the camera and stand on the bridge at eight in the morning, when the fog and the color are doing their best work at the same time.',
      '<b>On the trails.</b> October is the year’s best argument for walking. The air finally cooperates, the long views return as the canopy opens, and places like Bear Creek Overlook, about eight minutes from the cabin, and the old stone wall on Fort Mountain are at their finest in sweater weather. Even the gravel road to camp gets in on it, running the last few miles through a tunnel of yellow that makes the drive in feel like part of the stay, which, around here, it always was.',
      '<b>A word about the calendar.</b> We will be honest with you, because honesty is the house policy. October weekends at camp go first every year, and they go early, mostly to people who stood on the bridge the previous October and made themselves a promise. If fall in the mountains is the trip you have been meaning to take, mean it a little sooner. The leaves keep their own schedule, and so, it turns out, does everyone else.',
      'The rest of the year we will tell you the Cohuttas are a four-season range, and we will mean it. Spring has the wildflowers and the loud water, summer has the creek and the cool nights, winter has the bare long views and the fire. But October has the whole valley burning gold over trout water, and there is no use pretending that is an ordinary thing.',
    ],
  },
  {
    slug: 'riding-from-camp',
    title: 'Riding from Camp: Bear Creek, the Pinhoti, and the Case for a Real Basecamp',
    seoTitle: 'Riding Bear Creek and the Pinhoti from Camp',
    kicker: 'Mountain biking',
    description:
      'A mountain biker’s weekend from Sherpa Camp: the Bear Creek loop, the Gennett Poplar, Pinhoti singletrack near Mulberry Gap, and a warm cabin waiting at the end of it.',
    date: '2025-04-01',
    minutes: 4,
    photo: 'country',
    section: 'Local recreation',
    drive: 'Mulberry Gap is about 5 minutes from the cabin. The Bear Creek trailhead is 15 to 20.',
    access: { checked: '2026-12-11', lines: [
      'Forest Service Road 18 (Muskrat Creek) is closed past the Windy Gap Trailhead because of a roadslide, per Georgia DNR on December 1, 2026.',
      'Georgia DNR closed Old CCC Camp Road (Forest Service Road 18) to through traffic from September 8, 2026 while crews paved the stretch along Holly Creek. The paving is finished and the road is open, by our own note from the cabin on December 11, 2026.',
      'Bikes go under the deck or on the porch at the cabin. Never inside.',
    ], sources: [{ label: 'Georgia DNR, Cohutta WMA', url: 'https://georgiawildlife.com/cohutta-wma' }] },
    trail: { label: 'Bear Creek Trail', url: 'https://cohuttawildernesstrails.com/trails/bear-creek-trail' },
    body: [
      'Ask a mountain biker in Atlanta where the real riding is, and once you get past the local parks the answer points north. The Cohutta corridor around Ellijay and Chatsworth holds some of the best backcountry singletrack in the Southeast, and Sherpa Camp sits inside it, up a gravel road on Holly Creek with the trailheads scattered around you like dropped pins. This is the weekend we would build if the bikes are coming.',
      '<b>Saturday: Bear Creek.</b> The classic, about 15 minutes from the cabin door. The loop climbs on old roadbed and pays you early, because a short spur leads to the Gennett Poplar, a tulip poplar roughly twenty feet around that was already old when the loggers took everything around it a century ago and left it standing. Trees like this used to be ordinary in these mountains. Now there is this one, and you should touch it. The rest of the loop is honest Cohutta riding, rooty in the trees, fast where it wants to be, with creek crossings that will settle any lingering debate about whether your shoes are waterproof.',
      '<b>Sunday: the Pinhoti.</b> The long trail of these mountains runs practically through the neighborhood, and the sections near Mulberry Gap are the famous ones, the singletrack that shows up on every regional list for good reason. If your legs are ambitious, ask about the Mountaintown descent, a long backcountry plunge that has earned every word of its reputation. Ask us about current conditions first, though. Backcountry means backcountry out here, and the Cohuttas do not grade on a curve.',
      'Mulberry Gap itself deserves its flowers. The bike camp over the ridge feeds hungry riders and runs shuttles, and it has done more for trail culture in these mountains than any brochure ever will. Stop in. The riding here is better because that place exists.',
      '<b>Now the basecamp argument.</b> Anyone can point you at trails. The question that decides a weekend is what happens after the ride, when you are filthy and hollowed out and the drive back to town sounds like a punishment. At camp the answer goes like this. Wash the dust off rider and machine. Walk down to Holly Creek, which runs cold enough to double as an ice bath and is exactly as effective and exactly as unpleasant as the expensive kind. Sit on the porch in a dry shirt while somebody lights the grill. Let Starlink confirm that your job survived the day without you, then put the phone down, because the fire pit does not take calls.',
      'The cabin sleeps five, with a king loft for whoever claimed it first and a bunk room for the rest of the crew, and the whole place sits on the creek with national forest on every side. Nobody in the next unit over, because there is no next unit over. You lose cell service ten minutes before you arrive, which sounds like a flaw until Sunday morning, when it reveals itself as the amenity nobody lists.',
      '<b>The practical bits.</b> Bear Creek and the Pinhoti trailheads are 10 to 15 minutes away by gravel and pavement. Mulberry Gap is about 5 minutes. Bring more layers than the forecast suggests, because the valley runs cooler than town, and bring your own spares, because the nearest bike shop is not near. Bikes sleep under the deck, out of the weather, or on the porch. Never inside. We keep notes on trail conditions and are glad to share them, along with strong opinions about which direction to ride Bear Creek.',
      'Your legs will file a complaint on Sunday morning. The creek hears the appeal, and it rules quickly.',
    ],
  },
  {
    slug: 'fishing-holly-creek',
    title: 'Trout Water: Fishing Holly Creek',
    kicker: 'Trout',
    description:
      'Wild trout live in Holly Creek at Sherpa Camp’s doorstep. Where to cast, what to bring, and how to fish the headwaters of a Cohutta mountain stream.',
    minutes: 5,
    photo: 'hollyAngler',
    section: 'Local recreation',
    drive: 'The creek is at the bottom of the porch steps.',
    access: { checked: '2026-12-11', lines: [
      'Holly Creek runs past the cabin all year. Everything caught at Sherpa Camp goes back in the creek.',
      'Georgia requires a fishing license and a trout license for anyone 16 and older. Check current rules before you cast.',
      'Georgia DNR closed Old CCC Camp Road (Forest Service Road 18) to through traffic from September 8, 2026 while crews paved the stretch along Holly Creek. The paving is finished and the road is open, by our own note from the cabin on December 11, 2026.',
    ], sources: [{ label: 'Georgia DNR, Cohutta WMA', url: 'https://georgiawildlife.com/cohutta-wma' }] },
    trail: { label: 'Holly Creek watershed', url: 'https://cohuttawildernesstrails.com/watershed/holly-creek' },
    body: [
      'The creek introduces itself before the cabin does. You hear it from the porch and hear it again from the loft, and if you stand on the little sandy beach long enough you will eventually see the reason this field note exists. A small shadow holding in the current, nose upstream, waiting for the water to bring it dinner.',
      'Holly Creek is trout water, and has been for as long as anyone bothered to write these things down. The lower creek, down toward Chatsworth where the road turns back to pavement, gets stocked through the warm months and fishes the way stocked water fishes. Up here at the headwaters the fish are mostly wild rainbows, quick little things colored like the creek bottom they came from, plus the occasional brown that has been making better decisions than its neighbors. Wild fish in small water are a different sport entirely. They spook at a heavy footfall on the bank. They refuse a fly that drags even slightly against the current. A nine-inch wild rainbow is nine inches of pure judgment, and being judged by one is half the fun.',
      '<b>What to bring.</b> A short, light rod is the right tool for water this size, something like a seven-and-a-half-foot three-weight. Longer rods spend the day arguing with rhododendron. A small box of dry flies covers most of the year, and a dry with a little nymph hung beneath it covers the rest. Nothing about this creek requires expensive taste. It requires a quiet approach and a short cast, and a certain peace about losing a few flies to the laurel, which should be understood as rent.',
      'If you are fishing with kids, a spinning rod and a small inline spinner work, and work well. There is no purity test on Holly Creek. A seven-year-old who catches her first trout twenty steps from the porch does not care what it was caught on, and neither does the trout.',
      '<b>The paperwork.</b> Georgia asks for a fishing license and a trout license, both available online through Georgia DNR in about five minutes. The regulations shift now and then, so check the current rules before you rig up. On the property itself we ask that every fish goes back in the creek. Catch and release keeps the wild fish here doing what wild fish do, which is mostly ignoring us. Downstream and in the stocked sections, the state’s rules are the rules.',
      '<b>Where to look.</b> Trout in small creeks hold where fast water meets slow. The seam beside the main run. The pocket behind a boulder. The shaded slot where the current digs under the far bank. The tail of a pool at dusk. Skip the flat, shallow stretches, fish anything with depth and shade, and start closer to your feet than pride suggests, because the first cast to a pool is the one the fish believes.',
      'The honest truth about fishing at camp, though, is that the fish are only part of it. Fishing here is a tradition more than a technical pursuit. It is a reason to stand in moving water at seven in the morning with fog still on the creek and coffee going cold on a rock behind you. It is the excuse a father needs to teach a knot. It is a kid turning over stones to find out what trout eat, and coming up with a hellgrammite and a full half hour of entertainment. The creek was running ten thousand years before anyone thought to rate it online, and it will take your measure kindly.',
      'If you come to fish, tell us. We keep current notes on the water and are glad to point you at it. And if the trout refuse you all weekend, the porch has never refused anyone.',
    ],
  },
  {
    slug: 'lake-conasauga',
    title: 'Lake Conasauga: The Highest Water in Georgia',
    kicker: 'Up the road',
    description:
      'A spring-fed lake at 3,150 feet, dug by hand and finished in 1940. Lake Conasauga, Grassy Mountain, and the road that keeps climbing past Sherpa Camp.',
    minutes: 5,
    photo: 'conasauga',
    section: 'Regional history',
    drive: 'About nine miles and 35 minutes from the cabin, on gravel forest roads.',
    access: { checked: '2026-12-11', lines: [
      'Lake Conasauga Recreation Area is closed for winter. The Forest Service lists its season as mid-April, possibly later because of water leaks, through October 31.',
      'The road up to the lake is gated from December 29 to March 1. On a clear day you can park at the gate and walk or ride in.',
      'Grassy Mountain fire tower is closed to visitors. The trail to it is open.',
    ], sources: [{ label: 'U.S. Forest Service, Lake Conasauga', url: 'https://www.fs.usda.gov/r08/chattahoochee-oconee/recreation/lake-conasauga' }] },
    trail: { label: 'Lake Conasauga', url: 'https://cohuttawildernesstrails.com/destinations/lake-conasauga' },
    body: [
      'The road that brings you to camp does not end at camp. It gives up its pavement, takes the name CCC Camp Road, and keeps climbing into the national forest, and if you follow it far enough up the mountain you arrive at something that should not exist. A lake near the top of Grassy Mountain. The highest lake in Georgia, sitting at about 3,150 feet.',
      'Mountains in Georgia do not come with lakes on top. This one is here because in the late 1930s the Civilian Conservation Corps put a camp in this valley, the camp that gave our road its name, and sent crews up the mountain to dam a cold spring-fed creek near the summit. They finished the work by hand in 1940. Depression-era men with shovels and wheelbarrows built a lake on a mountaintop so that, eighty-six years later, your kids could swim in it. It is worth sitting with that on the drive up. Somebody made this for people he would never meet.',
      '<b>What you find at the top.</b> Cold, clear water ringed in hemlock and rhododendron, a small swimming beach, picnic tables under old trees, and a Forest Service campground that fills up on summer weekends. The lake is spring-fed and stays bracing straight through August, which is either a warning or the main attraction, depending on the child. The Songbird Trail makes an easy, nearly flat loop from the lake through a beaver-pond bottom that is one of the better birding walks in the Cohuttas, and it is exactly the right length for legs that gave their best effort in the water an hour earlier.',
      '<b>Grassy Mountain.</b> From the lake area a trail climbs toward the old fire tower on the summit of Grassy Mountain. The tower itself is closed to visitors, but the trail is open and worth the climb. In late July and August, wild blueberries ripen along the upper stretch, and progress slows accordingly. Budget for it.',
      '<b>Practical notes.</b> The drive from camp is forest road the whole way, gravel, fine for most vehicles in dry weather, and slower than the mileage suggests, which is the correct speed for that road anyway. It is about nine miles and 35 minutes from the cabin. Bring a picnic and water shoes. The road to the lake closes December 29 and reopens March 1. In winter you can park at the gate when it is clear and continue by bike. If you stay past dusk, drive down slowly. Deer own the road after dark, and owls run the toll booths.',
      'Or skip the night drive and be back at camp by supper, which is what we would do. The stars over the fire pit are nearly as good as the stars over the lake, and the hot chocolate is considerably closer.',
      'The larger point of Lake Conasauga, for a guest at camp, is what it says about where you are staying. This is the country the cabin sits in. The same waters, the same CCC ghosts, the same forest running unbroken from your porch to that summit. An afternoon up there costs a tank of nothing and a cooler of sandwiches, and it ends with everyone asleep by nine, which seasoned parents will recognize as the actual amenity.',
      'Ask us before you go. We will tell you the current state of the road, where to park when the campground lot fills, and whether the blueberries are in.',
    ],
  },
];
