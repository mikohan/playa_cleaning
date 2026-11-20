/**
 * City + service pages: /locations/<city>/deep-cleaning and
 * /locations/<city>/move-in-cleaning (Vlad, 2026-11-19: accent on move-in).
 * Every page has its own text: what homes in that area are like and what
 * that means for the cleaning. Prices come from lib/service-pricing.ts and
 * are never written here. Voice: Alicia, plain words.
 */
export const CITY_SERVICES = ["deep-cleaning", "move-in-cleaning"] as const
export type CityService = (typeof CITY_SERVICES)[number]

export interface CitySection {
  h2: string
  paragraphs: string[]
}

export interface CityCopy {
  /** First sentence of the quick answer, about this city */
  lead: string
  sections: CitySection[]
  faq: { question: string; answer: string }[]
  /** userName of reviews from app/data/data.ts to show on this page */
  reviews: string[]
}

export interface CityInfo {
  slug: string
  name: string
  zips: string
  /** What homes there look like (hero line) */
  homes: string
  neighborhoods: string[]
  moveIn: CityCopy
  deep: CityCopy
  nearby: string[]
  /**
   * false hides the page from Google (noindex) and from llms.txt. If you set
   * a city to false, also add "/locations/<city>/*" to the exclude list in
   * next-sitemap.config.js.
   */
  localReady: boolean
}

export const CITIES: Record<string, CityInfo> = {
  "playa-vista": {
    slug: "playa-vista",
    name: "Playa Vista",
    zips: "90094",
    homes:
      "Playa Vista is a newer planned neighborhood: apartment and condo buildings around Central Park, lofts by The Runway, and family homes in Phase 2 near Crescent Park.",
    neighborhoods: ["Phase 1", "Phase 2", "The Runway", "Central Park", "Crescent Park"],
    moveIn: {
      lead: "Playa Vista is home base for Playa Cleaning, so it's the easiest place for me to fit a clean between your key date and your movers.",
      sections: [
        {
          h2: "What a Playa Vista move-in clean is about",
          paragraphs: [
            "Homes here were built from the early 2000s on, so a move-in clean is mostly about what the last people left behind: crumbs in kitchen drawers, a film on stone counters, fingerprints on stainless appliances and soap scum on glass shower doors.",
            "Big sliding doors and windows are common in these buildings, and their tracks collect dust and grit during a move. I clean the tracks and sills, wipe every cabinet front, pull out the fridge and stove to clean behind and under them, and finish with the floors before your furniture covers them.",
          ],
        },
        {
          h2: "Planning around your building",
          paragraphs: [
            "Many Playa Vista buildings have a leasing office or front desk and ask residents to reserve the elevator or a loading time for moves. The day before your movers is the best slot for the cleaning: the unit is empty and the elevator is free.",
            "If you get the keys a few days early, a key or fob left at the front desk is enough. I check in there, clean, and let you know when I'm done.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you clean in both Phase 1 and Phase 2?",
          answer: "Yes, every part of 90094, from the apartments by The Runway to the houses around Crescent Park.",
        },
        {
          question: "Can I book a move-in clean for a townhome or house in Playa Vista?",
          answer: "Yes. Pick House in the calculator and it prices the home by bedrooms and bathrooms.",
        },
      ],
      reviews: ["Ievgeniia Ostrovska", "Sam Edwards", "Ben Michael"],
    },
    deep: {
      lead: "Playa Vista homes are newer, and fine dust still settles on vents, baseboards, window tracks and the tops of cabinets.",
      sections: [
        {
          h2: "Deep cleaning a newer Playa Vista home",
          paragraphs: [
            "Newer homes here have a lot of glass, stainless steel and stone. They look clean from across the room and show every streak up close. A deep clean polishes the appliance fronts, details the shower glass, scrubs the grout and degreases the stovetop and hood filter.",
            "I also go room by room for the parts a weekly clean skips: baseboards and door frames by hand, light switches, ceiling fans and the tracks of the sliding doors that open onto balconies and patios.",
          ],
        },
        {
          h2: "Busy schedules, easy access",
          paragraphs: [
            "A lot of people in Playa Vista work long hours at the offices nearby. You can stay at work: a key, a door code or a fob at the front desk works, and I lock up when I leave.",
            "After one deep clean, a regular visit every week or two keeps the home that way.",
          ],
        },
      ],
      faq: [
        {
          question: "How often should a Playa Vista apartment get a deep clean?",
          answer: "Once to start, then every few months if you have regular cleanings in between. Without regular cleanings, plan on a deep clean every month or two.",
        },
        {
          question: "Can you clean while I'm at work?",
          answer: "Yes. Leave a key or fob with the front desk or share a door code, and I'll let you know when I'm done.",
        },
      ],
      reviews: ["Ben Michael", "Ira Koroleva", "Medet Zhandyrbai"],
    },
    nearby: ["westchester", "marina-del-rey", "culver-city"],
    localReady: true,
  },

  "santa-monica": {
    slug: "santa-monica",
    name: "Santa Monica",
    zips: "90401–90405",
    homes:
      "Santa Monica runs from craftsman and Spanish-style houses in Ocean Park and Sunset Park to older apartment buildings in Mid-City and condos north of Montana.",
    neighborhoods: ["Ocean Park", "Sunset Park", "Mid-City", "Wilshire Montana", "North of Montana", "Pico", "Downtown"],
    moveIn: {
      lead: "Santa Monica has a lot of older apartment buildings and houses, so a move-in clean here often means older tile, grout and window tracks that need real scrubbing.",
      sections: [
        {
          h2: "Older Santa Monica homes need more scrubbing",
          paragraphs: [
            "Many Santa Monica apartments were built between the 1950s and the 1970s. They have original tile with dark grout, aluminum window tracks, wall heaters and kitchen cabinets with years of grease on the fronts. I scrub the tile and grout, clean the tracks and sills, and degrease every cabinet front and the stovetop.",
            "Behind and under the fridge and stove is where an older unit hides the most. I pull both out and clean the floor and walls behind them before you move in.",
          ],
        },
        {
          h2: "Parking and timing in Santa Monica",
          paragraphs: [
            "Street parking is tight Downtown, in Ocean Park and near Montana Avenue, and many buildings have no guest parking. If you have a garage spot or a guest pass I can use, tell me when you book and I'll plan around it.",
            "Book the clean for after the old tenant moves out and before your movers arrive. An empty unit is the only time every floor and cabinet is open.",
          ],
        },
      ],
      faq: [
        {
          question: "Which Santa Monica zip codes do you cover?",
          answer: "All of them: 90401, 90402, 90403, 90404 and 90405.",
        },
        {
          question: "Can you get the beach sand out before I move in?",
          answer: "Yes. Near the beach, sand collects in window tracks, sliding doors, closet floors and the edges of the carpet. I vacuum and wipe all of them.",
        },
      ],
      reviews: ["Sam Edwards", "Sara S.", "Ruba Al Baroudi"],
    },
    deep: {
      lead: "Ocean air in Santa Monica brings salt, sand and moisture inside, so a deep clean here focuses on windows, door tracks and bathrooms.",
      sections: [
        {
          h2: "What the marine layer does to a home",
          paragraphs: [
            "Morning fog and ocean air leave a salty film on windows and mirrors and keep bathrooms damp. Over time that means mildew in grout and caulk lines, limescale on fixtures and gritty sliding door tracks.",
            "A deep clean scrubs the tile and grout, removes limescale from faucets and shower heads, details the shower glass and cleans every window track and sill.",
          ],
        },
        {
          h2: "Deep cleaning older Santa Monica houses",
          paragraphs: [
            "Craftsman and Spanish-style houses in Ocean Park and Sunset Park have wood trim, built-ins, wood floors and a lot of door frames. I wipe the baseboards and trim by hand, dust the built-ins and fixtures, and vacuum the edges of every room.",
            "If you've lived in your apartment for years, a deep clean once or twice a year keeps grease and limescale from building up.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you deep clean north of Montana and in Ocean Park?",
          answer: "Yes, all of Santa Monica, from North of Montana down to Ocean Park and Sunset Park.",
        },
        {
          question: "Can a deep clean get rid of mildew in the shower?",
          answer: "Mildew on the surface of tile, grout and caulk, yes. If it has grown into the caulk itself, the caulk needs to be replaced, and I'll tell you if I see that.",
        },
      ],
      reviews: ["Valeria Fekete", "Howard Fleischer", "Shushan Arakelyan"],
    },
    nearby: ["venice", "marina-del-rey", "culver-city", "playa-vista"],
    localReady: true,
  },

  "culver-city": {
    slug: "culver-city",
    name: "Culver City",
    zips: "90230, 90232",
    homes:
      "Culver City has new mid-rise apartments by the Expo Line, 1940s and 1950s houses in Sunkist Park and Carlson Park, hillside homes in Culver Crest and Blair Hills, and condos in Fox Hills.",
    neighborhoods: ["Downtown", "Carlson Park", "Culver Crest", "Blair Hills", "Sunkist Park", "Fox Hills", "Culver West"],
    moveIn: {
      lead: "Culver City has brand-new apartments near Downtown and the Expo Line and older houses on quiet streets, and each needs a different move-in clean.",
      sections: [
        {
          h2: "New apartments near Downtown Culver City",
          paragraphs: [
            "In a new building, the move-in clean is about the last tenant and the move itself: dust in cabinets and drawers, smudges on appliances, grit in window tracks and footprints across the floors. I wipe every cabinet front, polish the appliances, clean the bathrooms top to bottom and finish the floors.",
            "These buildings usually have set move-in hours and an elevator to reserve. Share your building's rules when you book and I'll fit the cleaning into them.",
          ],
        },
        {
          h2: "Older houses in Sunkist Park, Carlson Park and Culver Crest",
          paragraphs: [
            "Mid-century houses have more of everything to clean: wood trim and baseboards, older tile, built-in cabinets and windows with deep sills. I clean all of it, and pull out the fridge and stove to clean behind and under them.",
            "Houses are priced by bedrooms and bathrooms in the calculator, so you see the full price before you book.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you cover both Culver City zip codes?",
          answer: "Yes, 90230 and 90232, including Fox Hills, Culver Crest and Blair Hills.",
        },
        {
          question: "Can you clean on the same day the old tenant moves out?",
          answer: "Yes, if the unit is empty and I can get in. Tell me the move-out time when you book and I'll schedule after it.",
        },
      ],
      reviews: ["Ievgeniia Ostrovska", "Bekzat Gizatov", "Whithney Paqui"],
    },
    deep: {
      lead: "Culver City homes near Washington, Venice and Sepulveda Boulevards collect street dust fast, so a deep clean here goes after sills, blinds, baseboards and vents.",
      sections: [
        {
          h2: "Street dust from busy boulevards",
          paragraphs: [
            "Traffic on Washington, Venice and Sepulveda puts fine black dust on window sills, blinds and anything near an open window. A deep clean wipes the sills and tracks, dusts the fixtures and fans and hand-wipes the baseboards, where the dust settles last.",
            "If the blinds need a full clean, add them in the calculator.",
          ],
        },
        {
          h2: "Hillside homes in Culver Crest and Blair Hills",
          paragraphs: [
            "Hillside houses have big windows, decks and a lot of glass facing the view. I detail the mirrors and interior glass, clean the door tracks to the deck and degrease the kitchen, the room that gets the most use.",
            "In a Fox Hills condo, the same deep clean fits a smaller space, and the price follows the bedroom and bathroom count.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you deep clean condos in Fox Hills?",
          answer: "Yes, condos, apartments and houses anywhere in 90230 and 90232.",
        },
        {
          question: "Do I need to move my things before a deep clean?",
          answer: "Clear the counters and the floor where you can. I vacuum under furniture I can reach and wipe around what stays.",
        },
      ],
      reviews: ["Medet Zhandyrbai", "Jillian Chamberlain", "Ruba Al Baroudi"],
    },
    nearby: ["playa-vista", "westchester", "santa-monica"],
    localReady: true,
  },

  "marina-del-rey": {
    slug: "marina-del-rey",
    name: "Marina del Rey",
    zips: "90292",
    homes:
      "Marina del Rey is mostly apartment and condo buildings around the harbor, many with balconies over the water, along Admiralty Way, Via Marina and Panay Way.",
    neighborhoods: ["Admiralty Way", "Via Marina", "Panay Way", "Mother's Beach", "Fisherman's Village"],
    moveIn: {
      lead: "Marina del Rey buildings are large and managed, so a move-in clean here is about timing it with the front desk and the elevator.",
      sections: [
        {
          h2: "Moving into a Marina building",
          paragraphs: [
            "Most buildings here have a leasing office or front desk, set move-in hours and an elevator you reserve. Book the cleaning for the day before your movers. Leave a key or fob at the desk and add me as a guest, and I'll check in there.",
            "Parking is limited around the harbor. If your building has a guest spot, tell me when you book.",
          ],
        },
        {
          h2: "Balconies, sliding doors and sea air",
          paragraphs: [
            "Units facing the water have big sliding doors and balconies, and the tracks fill with salt, grit and dust while a unit sits empty. I clean the tracks and sills, wipe the glass inside, and clean the kitchen and bathrooms top to bottom.",
            "I also pull out the fridge and stove to clean behind and under them, then finish the floors before the boxes come in.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you clean in the high-rises on Admiralty Way and Via Marina?",
          answer: "Yes. Every building in 90292 is in my area.",
        },
        {
          question: "Can you clean the balcony too?",
          answer: "Yes. Add Patio/Balcony in the calculator and it's part of your price.",
        },
      ],
      reviews: ["Sam Edwards", "Ruba Al Baroudi", "Valeria Fekete"],
    },
    deep: {
      lead: "Sea air in Marina del Rey leaves a salty film on glass and keeps bathrooms damp, so a deep clean here focuses on windows, tracks and tile.",
      sections: [
        {
          h2: "Salt film, mildew and harbor dust",
          paragraphs: [
            "Living next to the water means a film on windows and balcony doors, damp bathrooms and mildew in grout lines. A deep clean details the mirrors and glass, scrubs the tile and grout, removes limescale from fixtures and wipes the shower glass clear.",
            "Window tracks and sliding door tracks get a full clean too, since that's where salt and grit build up.",
          ],
        },
        {
          h2: "Busy weeks, easy access",
          paragraphs: [
            "Front desks make it simple: leave a key or fob, add me as a guest, and I'll check in and lock up when I'm done. You can be at work or out on the water.",
            "After a deep clean, regular visits every week or two keep the salt and dust from building back up.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you deep clean near Mother's Beach and Fisherman's Village?",
          answer: "Yes, anywhere in Marina del Rey, 90292.",
        },
        {
          question: "Can you clean while I'm traveling?",
          answer: "Yes. Leave a key or fob at the front desk and I'll let you know when the clean is done.",
        },
      ],
      reviews: ["Ira Koroleva", "Whithney Paqui", "Sara S."],
    },
    nearby: ["venice", "playa-vista", "santa-monica", "westchester"],
    localReady: true,
  },

  westchester: {
    slug: "westchester",
    name: "Westchester",
    zips: "90045",
    homes:
      "Westchester is mostly single-family houses from the 1940s and 1950s in Kentwood, Loyola Village and Westport Heights, plus apartments near LMU and along Sepulveda.",
    neighborhoods: ["Kentwood", "North Kentwood", "Loyola Village", "Westport Heights", "Osage", "Around LMU"],
    moveIn: {
      lead: "Most Westchester homes are single-family houses, so a move-in clean here covers a whole house: every room, bathroom and closet before your boxes arrive.",
      sections: [
        {
          h2: "Moving into a Westchester house",
          paragraphs: [
            "There's usually no elevator or front desk to plan around, so the best time is right after the sellers or last tenants leave and before your movers. I need the keys or a lockbox code, and the home empty.",
            "Mid-century houses have older tile bathrooms, wood floors, deep window sills and a lot of baseboard. I scrub the tile and grout, hand-wipe the baseboards and door frames, clean the sills and tracks and finish every floor.",
          ],
        },
        {
          h2: "Kitchens after a move",
          paragraphs: [
            "Kitchens are where a move-out leaves the most. I pull out the fridge and stove and clean behind and under them, degrease the stovetop and hood filter, wipe every cabinet front and clean the sink and faucet.",
            "Houses near LAX can also have a film of fine dust on window sills and patio doors. I wipe those down so the house is ready when you walk in.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you clean in Kentwood and near LMU?",
          answer: "Yes, all of 90045: Kentwood, Loyola Village, Westport Heights and the apartments around LMU.",
        },
        {
          question: "Can you clean a house with a lockbox before I move in?",
          answer: "Yes. Share the lockbox code once your agent says it's OK, and I'll lock up and put the key back when I'm done.",
        },
      ],
      reviews: ["Ievgeniia Ostrovska", "Bekzat Gizatov", "Chris Pizzi"],
    },
    deep: {
      lead: "Westchester houses near LAX get fine dust on sills, patio doors and window tracks, so a deep clean here starts with the windows and works through every room.",
      sections: [
        {
          h2: "Airport dust and older houses",
          paragraphs: [
            "Homes close to the airport get a gray film on window sills, tracks and patio doors. In a mid-century house with many windows, that adds up. A deep clean wipes every sill and track, details the mirrors and glass and dusts the fixtures and ceiling fans.",
            "Older bathrooms with original tile get the grout scrubbed and the limescale taken off the fixtures.",
          ],
        },
        {
          h2: "Family houses that get a lot of use",
          paragraphs: [
            "A family house gets a lot of use. I degrease the stovetop and hood filter, sanitize the trash can and high-touch surfaces like handles and switches, and vacuum under the furniture I can reach.",
            "Pets at home? Mark it in the calculator so I come ready for the hair.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you deep clean houses in Loyola Village and Westport Heights?",
          answer: "Yes, every part of 90045.",
        },
        {
          question: "Do I need to be home for a deep clean?",
          answer: "No. A key, a door code or a lockbox works, and I lock up when I leave.",
        },
      ],
      reviews: ["Howard Fleischer", "Shushan Arakelyan", "Valeria Fekete"],
    },
    nearby: ["playa-vista", "culver-city", "marina-del-rey"],
    localReady: true,
  },

  "redondo-beach": {
    slug: "redondo-beach",
    name: "Redondo Beach",
    zips: "90277, 90278",
    homes:
      "Redondo Beach has tall townhomes in North Redondo, condos near the pier and King Harbor, and houses in the Hollywood Riviera.",
    neighborhoods: ["North Redondo", "South Redondo", "King Harbor", "Riviera Village", "Hollywood Riviera"],
    moveIn: {
      lead: "A lot of North Redondo homes are two- and three-story townhomes, so a move-in clean here covers every floor and staircase before the boxes go up.",
      sections: [
        {
          h2: "Townhomes with stairs and several floors",
          paragraphs: [
            "Townhomes in North Redondo spread the rooms over two or three floors, with a bathroom on most of them and stairs in between. I clean every floor top to bottom: bathrooms, the kitchen, baseboards on every level, and the stairs and railings.",
            "In the kitchen I pull out the fridge and stove, clean behind and under them, wipe the cabinet fronts and degrease the stovetop.",
          ],
        },
        {
          h2: "Parking and beach sand",
          paragraphs: [
            "Streets in North Redondo are narrow and parking fills fast. If you have a driveway or garage spot I can use, tell me when you book.",
            "Near the pier and the harbor, sand gets into window tracks and sliding doors. I clean those out so you start fresh.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you clean in both North and South Redondo?",
          answer: "Yes, 90278 in the north and 90277 in the south, including Riviera Village and the Hollywood Riviera.",
        },
        {
          question: "How is a three-story townhome priced?",
          answer: "By bedrooms and bathrooms. Pick House in the calculator and you'll see the full price before you book.",
        },
      ],
      reviews: ["Sam Edwards", "Bekzat Gizatov", "Jillian Chamberlain"],
    },
    deep: {
      lead: "Beach sand and sea air in Redondo Beach end up in tracks, carpets and bathrooms, so a deep clean here goes after every floor and every track.",
      sections: [
        {
          h2: "Sand, salt and stairs",
          paragraphs: [
            "Sand comes in on shoes and towels and settles in carpet edges, stair corners and sliding door tracks. I vacuum the edges and crevices, clean every track and sill and wipe the stairs and railings by hand.",
            "Salt air leaves a film on mirrors and glass and keeps bathrooms damp. I scrub the tile and grout, remove limescale and detail the shower glass.",
          ],
        },
        {
          h2: "Larger houses in the Hollywood Riviera",
          paragraphs: [
            "Riviera houses are often larger, with more bathrooms and bigger kitchens. The deep clean covers all of it, and the price follows the bedroom and bathroom count.",
            "After one deep clean, a regular visit every week or two keeps the sand and dust from building up again.",
          ],
        },
      ],
      faq: [
        {
          question: "Do you deep clean condos near the pier and King Harbor?",
          answer: "Yes, condos, townhomes and houses anywhere in Redondo Beach.",
        },
        {
          question: "Do you clean the stairs and railings?",
          answer: "Yes. Stairs, railings and the baseboards along them are part of the deep clean.",
        },
      ],
      reviews: ["Ira Koroleva", "Medet Zhandyrbai", "Chris Pizzi"],
    },
    nearby: ["westchester", "playa-vista"],
    localReady: true,
  },
}

export function cityServiceParams() {
  return Object.keys(CITIES).flatMap((slug) =>
    CITY_SERVICES.map((service) => ({ slug, service }))
  )
}
