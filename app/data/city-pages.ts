/**
 * City + service pages: /locations/<city>/deep-cleaning and
 * /locations/<city>/move-in-cleaning (Vlad, 2026-11-19: accent on move-in).
 * Facts about each area come from the city pages in the CMS. Prices come
 * from lib/service-pricing.ts. Voice: Alicia, plain words.
 */
export const CITY_SERVICES = ["deep-cleaning", "move-in-cleaning"] as const
export type CityService = (typeof CITY_SERVICES)[number]

export interface CityInfo {
  slug: string
  name: string
  zips: string
  /** What homes there look like (one sentence) */
  homes: string
  /** Move-in notes for this area */
  moveIn: string
  /** Deep-clean notes for this area */
  deep: string
  /** Area-specific question for both pages */
  localFaq: { question: string; answer: string }
  nearby: string[]
  /**
   * true once the page has real local material (jobs, photos, reviews
   * from this city). Until then the page is noindex and out of the sitemap,
   * so Google does not see near-identical city pages (doorway rule).
   * When you flip this, also remove the city from next-sitemap.config.js.
   */
  localReady: boolean
}

export const CITIES: Record<string, CityInfo> = {
  "playa-vista": {
    slug: "playa-vista",
    name: "Playa Vista",
    zips: "90094",
    homes:
      "Playa Vista is mostly newer apartment and condo buildings, lofts near The Runway and family homes in Phase 2 around Crescent Park.",
    moveIn:
      "Most Playa Vista buildings ask you to book the elevator and a loading time for move-in day. Book the cleaning for the day before your movers, while the unit is empty and the elevator is free.",
    deep:
      "Newer buildings collect fine dust fast: on window tracks, vents, baseboards and the tops of cabinets. A deep clean takes all of it out, so the home stays easy to keep up.",
    localFaq: {
      question: "Do you clean in both Phase 1 and Phase 2 of Playa Vista?",
      answer:
        "Yes. Playa Vista is home base for Playa Cleaning, so every part of 90094 is in my area.",
    },
    nearby: ["westchester", "marina-del-rey", "culver-city"],
    localReady: false,
  },
  "santa-monica": {
    slug: "santa-monica",
    name: "Santa Monica",
    zips: "90401–90405",
    homes:
      "Santa Monica has everything from craftsman homes in Ocean Park to condos along Ocean Avenue and apartments north of Montana.",
    moveIn:
      "Street parking is tight near Downtown Santa Monica and Montana Avenue. If your building has a guest spot or a loading zone, tell me when you book and I'll plan the arrival around it.",
    deep:
      "Ocean air brings salt and fine sand inside: on window sills, sliding door tracks and floors. A deep clean takes care of the corners a weekly clean doesn't reach.",
    localFaq: {
      question: "Which Santa Monica zip codes do you cover?",
      answer: "All of Santa Monica: 90401, 90402, 90403, 90404 and 90405.",
    },
    nearby: ["marina-del-rey", "culver-city", "playa-vista"],
    localReady: false,
  },
  "culver-city": {
    slug: "culver-city",
    name: "Culver City",
    zips: "90230, 90232",
    homes:
      "Culver City mixes mid-rise apartments along Washington Blvd, condos near Downtown and the Culver Steps, and family homes in Culver Crest and Carlson Park.",
    moveIn:
      "Apartment buildings around Downtown Culver City often have move-in hours and elevator bookings. Share your building's rules when you book and I'll fit the cleaning into them.",
    deep:
      "Homes near busy streets like Washington and Venice Blvd gather dust on sills, blinds and baseboards fast. A deep clean resets them, and regular visits keep them that way.",
    localFaq: {
      question: "Do you clean houses in Culver Crest and Carlson Park?",
      answer: "Yes, houses and apartments in both 90230 and 90232.",
    },
    nearby: ["playa-vista", "westchester", "santa-monica"],
    localReady: false,
  },
  "marina-del-rey": {
    slug: "marina-del-rey",
    name: "Marina del Rey",
    zips: "90292",
    homes:
      "Marina del Rey is mostly waterfront apartments and condos, many in high-rise buildings near Mother's Beach and the marina.",
    moveIn:
      "High-rise buildings in the Marina usually have a front desk, an elevator booking and set move-in hours. A key or fob left at the desk lets me clean before you arrive.",
    deep:
      "Sea air leaves a salty film on windows, balcony doors and sliding tracks. A deep clean takes it off, along with dust on vents and baseboards.",
    localFaq: {
      question: "Can you get into a building with a front desk or concierge?",
      answer:
        "Yes. Leave a key or fob with the front desk and add me as a guest, and I'll check in there.",
    },
    nearby: ["playa-vista", "santa-monica", "westchester"],
    localReady: false,
  },
  westchester: {
    slug: "westchester",
    name: "Westchester",
    zips: "90045",
    homes:
      "Westchester has classic mid-century houses in Kentwood and North Westchester, newer remodels, and apartments near LMU and Sepulveda.",
    moveIn:
      "Many Westchester homes are single-family houses, so there's no elevator to book. The best time for a move-in clean is right after the last owners leave and before your boxes arrive.",
    deep:
      "Mid-century houses have more baseboards, window sills and older tile to clean. A deep clean covers all of them, plus inside the oven and fridge.",
    localFaq: {
      question: "Do you serve Kentwood and North Westchester?",
      answer: "Yes, all of 90045, near LMU and LAX too.",
    },
    nearby: ["playa-vista", "culver-city", "marina-del-rey"],
    localReady: false,
  },
  "redondo-beach": {
    slug: "redondo-beach",
    name: "Redondo Beach",
    zips: "90277, 90278",
    homes:
      "Redondo Beach has tall, narrow townhomes in North Redondo, beach condos near the pier and houses in the Hollywood Riviera.",
    moveIn:
      "North Redondo streets are narrow and parking fills up. If you have a driveway or garage spot I can use, tell me when you book.",
    deep:
      "Three-story North Redondo homes have a lot of stairs, railings and baseboards. A deep clean covers every floor top to bottom.",
    localFaq: {
      question: "Do you clean in both North and South Redondo?",
      answer: "Yes, both 90277 and 90278.",
    },
    nearby: ["westchester", "playa-vista"],
    localReady: false,
  },
}

export function cityServiceParams() {
  return Object.keys(CITIES).flatMap((slug) =>
    CITY_SERVICES.map((service) => ({ slug, service }))
  )
}
