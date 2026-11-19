/**
 * Cleaning guides (/guides/<slug>), written by Alicia.
 * Each guide opens with a short direct answer (what AI answers quote),
 * then sections, a FAQ and links to the matching service.
 * Prices are never typed: they come from lib/service-pricing.ts.
 * Legal facts in the deposit guide were checked 2026-11-19 against
 * California Civil Code 1950.5 summaries (see the sources section).
 */
import { fromPrice, priceFor, SIZE_ROWS } from "@/lib/service-pricing"
import {
  FREQUENCY_DISCOUNTS,
  HOME_TYPES,
  PRICING_ADDONS,
  deepCleaningScope,
} from "@/app/data/pricing"
import { DEPOSIT_AMOUNT, FREE_WINDOWS_WHEN_INCLUDED } from "@/lib/booking"
import type { RelatedLink } from "@/components/service-blocks/RelatedLinks"

type Text = string | (() => string)

export interface GuideSection {
  h2: string
  body?: Text[]
  list?: string[]
  table?: () => { head: string[]; rows: string[][] }
}

export interface Guide {
  slug: string
  title: string
  metaTitle: string
  description: () => string
  published: string
  updated: string
  answer: () => string
  sections: GuideSection[]
  faq: () => { question: string; answer: string }[]
  related: RelatedLink[]
  sources?: { label: string; href: string }[]
}

const pct = (n: number) => `${Math.round(n * 100)}%`
const HOUSE = pct(HOME_TYPES.house.multiplier - 1)

const MOVE = { href: "/services/move-out-cleaning", label: "Move-out cleaning" }
const MOVE_IN = { href: "/services/move-in-cleaning", label: "Move-in cleaning" }
const DEEP = { href: "/services/deep-cleaning", label: "Deep cleaning" }
const REG = { href: "/services/standard-cleaning", label: "Regular cleaning" }
const CALC = { href: "/cleaning-calculator", label: "Price calculator" }

export const GUIDES: Guide[] = [
  {
    slug: "move-out-cleaning-checklist-deposit",
    title: "Move-Out Cleaning Checklist to Get Your Deposit Back in California",
    metaTitle: "Move-Out Cleaning Checklist for Your Deposit (California)",
    description: () =>
      "A room-by-room move-out cleaning checklist for California renters, plus what the law says about cleaning charges and the 21-day deposit deadline.",
    published: "2026-11-19",
    updated: "2026-11-19",
    answer: () =>
      "In California, a landlord can only charge for the cleaning needed to bring the unit back to how clean it was when you moved in, and has 21 days after you move out to return the deposit or send an itemized list of deductions. Clean the kitchen appliances inside, the bathrooms, baseboards, cabinets and floors, and take dated photos of every room before you hand back the keys.",
    sections: [
      {
        h2: "What California law says about cleaning",
        body: [
          "Under California Civil Code section 1950.5, the landlord can keep part of your deposit for cleaning only to return the unit to the level of cleanliness it had when you moved in. Within 21 days after you move out, the landlord must refund the deposit or send an itemized statement of deductions.",
          "For tenancies that started on or after July 1, 2025, landlords must take photos at move-in, and since April 1, 2025 they must photograph conditions before and after cleaning or repairs they charge for. Ask for the move-in photos in writing, and take your own.",
          "This is general information, not legal advice. For a dispute, contact a tenant rights group or an attorney.",
        ],
      },
      {
        h2: "Kitchen",
        list: [
          "Inside the oven, racks and door glass",
          "Inside the fridge and freezer, shelves and drawers",
          "Pull the fridge and stove out and clean behind and under them",
          "Stovetop and hood filter degreased",
          "Inside and outside the cabinets and drawers",
          "Inside the microwave",
          "Sink, faucet and countertops",
        ],
      },
      {
        h2: "Bathrooms",
        list: [
          "Tub or shower, tile and grout",
          "Limescale off faucets and the shower head",
          "Toilet, including the base and behind the tank",
          "Inside the medicine cabinet and vanity drawers",
          "Mirrors and shower glass",
          "Exhaust fan cover",
        ],
      },
      {
        h2: "Every room",
        list: [
          "Baseboards, door frames and light switches",
          "Window sills and window tracks",
          "Closet shelves and floors",
          "Ceiling fans and light fixtures",
          "Vacuum and mop every floor, corners included",
        ],
      },
      {
        h2: "Before you hand back the keys",
        body: [
          "Walk through each room and take dated photos from the same angles as your move-in photos. Under the law you can also ask for an inspection before you move out, so you have a chance to fix anything first.",
          () =>
            `If you'd rather not do it yourself, my move-out cleaning covers this list. It starts at $${fromPrice("move")} for a 1-bedroom apartment, and you pay after the cleaning.`,
        ],
      },
    ],
    faq: () => [
      {
        question: "How long does a California landlord have to return my deposit?",
        answer:
          "21 days after you move out, together with an itemized statement of any deductions.",
      },
      {
        question: "Can my landlord charge a flat cleaning fee?",
        answer:
          "Cleaning charges are limited to returning the unit to the cleanliness it had at move-in. A deposit can't be labeled non-refundable in California.",
      },
      {
        question: "What do landlords check most at move-out?",
        answer:
          "Inside the oven and fridge, bathrooms, baseboards, cabinets and floors. These are the areas on the checklist above.",
      },
    ],
    related: [MOVE, MOVE_IN, CALC],
    sources: [
      {
        label: "California Civil Code § 1950.5",
        href: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5",
      },
      {
        label: "California security deposit rights (Tellus)",
        href: "https://resources.tellusapp.com/tenants/california/security-deposits/california-security-deposit-rights",
      },
    ],
  },

  {
    slug: "move-in-cleaning-checklist",
    title: "Move-In Cleaning Checklist: What to Clean Before You Unpack",
    metaTitle: "Move-In Cleaning Checklist: Clean Before You Unpack",
    description: () =>
      "A move-in cleaning checklist for an empty home: kitchen, bathrooms, cabinets, floors and the spots you won't reach once furniture is in.",
    published: "2026-11-19",
    updated: "2026-11-19",
    answer: () =>
      "Clean a new home while it's empty: inside the fridge and oven, inside every cabinet and drawer, the bathrooms top to bottom, baseboards, window tracks and every floor. Do it between getting the keys and the movers arriving, because once furniture is in, half of these places are hard to reach.",
    sections: [
      {
        h2: "Why clean before you move in",
        body: [
          "Even a unit that looks clean has the last tenant's dust in vents and tracks, and grease inside the oven and on cabinet tops. Empty rooms are the easiest to clean well: nothing to move, every corner open.",
        ],
      },
      {
        h2: "Kitchen",
        list: [
          "Inside the fridge and freezer",
          "Inside the oven and the microwave",
          "Behind and under the fridge and stove",
          "Inside every cabinet and drawer, before your dishes go in",
          "Stovetop, hood filter and backsplash",
          "Sink, faucet and countertops",
        ],
      },
      {
        h2: "Bathrooms",
        list: [
          "Toilet inside and out, base and behind the tank",
          "Tub or shower, tile, grout and glass",
          "Inside the medicine cabinet and vanity drawers",
          "Faucets and the shower head",
        ],
      },
      {
        h2: "Every room",
        list: [
          "Closet shelves and floors",
          "Baseboards, door frames, switches and door handles",
          "Window sills and tracks",
          "Air vents and ceiling fans",
          "Vacuum and mop every floor",
        ],
      },
      {
        h2: "Plan it around move-in day",
        body: [
          "Many apartment buildings ask you to book the elevator and a loading time. Book the cleaning for the day before the movers, while the elevator is free and the unit is empty.",
          () =>
            `My move-in cleaning covers this list, with inside the cabinets as a $${PRICING_ADDONS.addons.cabinets.price} extra. It starts at $${fromPrice("move")} for a 1-bedroom apartment, and you pay after the cleaning.`,
        ],
      },
    ],
    faq: () => [
      {
        question: "Is a move-in clean the same as a deep clean?",
        answer:
          "It includes everything in a deep clean plus moving the fridge and stove to clean behind them. It's done in an empty home, so every surface gets cleaned.",
      },
      {
        question: "When should I book it?",
        answer: "Between getting the keys and the movers arriving, ideally the day before.",
      },
    ],
    related: [MOVE_IN, MOVE, DEEP],
  },

  {
    slug: "deep-cleaning-vs-regular-cleaning",
    title: "Deep Cleaning vs Regular Cleaning: What's the Difference?",
    metaTitle: "Deep Cleaning vs Regular Cleaning: The Difference",
    description: () =>
      `The difference between a deep clean and a regular clean, what each includes, which one to book first, and what each costs in Los Angeles.`,
    published: "2026-11-19",
    updated: "2026-11-19",
    answer: () =>
      `A regular clean keeps a home clean: floors, dust, kitchen counters, bathrooms, beds and trash. A deep clean adds the parts that build up over months: baseboards and door frames by hand, inside the oven and fridge, tile and grout, vents and fixtures. Book a deep clean first if your home hasn't had a professional clean in a month or two, then regular cleans to keep it that way.`,
    sections: [
      {
        h2: "What each one includes",
        table: () => ({
          head: ["", "Regular clean", "Deep clean"],
          rows: [
            ["Floors, dust, beds, trash", "Yes", "Yes"],
            ["Kitchen counters, sink, stovetop", "Yes", "Yes, degreased"],
            ["Bathrooms", "Yes", "Yes, tile and grout scrubbed"],
            ["Baseboards and door frames by hand", "Extra", "Yes"],
            ["Inside the oven and fridge", "Extra", "Yes"],
            [`Interior windows`, "Extra", `First ${FREE_WINDOWS_WHEN_INCLUDED} included`],
            ["Starting price (1 bed / 1 bath)", `$${fromPrice("standard")}`, `$${fromPrice("deep")}`],
          ],
        }),
      },
      {
        h2: "Which one to book first",
        body: [
          "If it's your first professional clean, or it has been more than a month or two, start with a deep clean. It takes out the buildup, and after that regular cleans are faster and keep the home at the same level.",
          () =>
            `Regular cleans cost less when they're on a schedule: weekly saves ${pct(FREQUENCY_DISCOUNTS.WEEKLY)} and every other week saves ${pct(FREQUENCY_DISCOUNTS.BIWEEKLY)}.`,
        ],
      },
    ],
    faq: () => [
      {
        question: "Is a deep clean worth it?",
        answer:
          "For a first visit or a home that hasn't been cleaned professionally in a while, yes. It reaches the places a regular clean leaves for later.",
      },
      {
        question: "How often should I get a deep clean?",
        answer:
          "Most homes need one to start, then a few times a year. With regular weekly or every-other-week cleans in between, fewer deep cleans are needed.",
      },
    ],
    related: [DEEP, REG, CALC],
  },

  {
    slug: "whats-included-in-a-deep-cleaning",
    title: "What's Included in a Deep Cleaning? The Full List",
    metaTitle: "What's Included in a Deep Cleaning: Full Checklist",
    description: () =>
      "The full deep cleaning checklist by room: living areas, kitchen and bathrooms, plus the extras you can add, from Playa Cleaning in Los Angeles.",
    published: "2026-11-19",
    updated: "2026-11-19",
    answer: () =>
      `A deep cleaning includes baseboards, door frames and switches by hand, dust off fans, vents and fixtures, the kitchen degreased with the inside of the microwave, oven and fridge, cabinet fronts, tile and grout scrubbed, limescale off fixtures, shower glass, and the toilet base and behind the tank. Up to ${FREE_WINDOWS_WHEN_INCLUDED} interior windows are included.`,
    sections: [
      { h2: deepCleaningScope.general.title, list: deepCleaningScope.general.included },
      { h2: deepCleaningScope.kitchen.title, list: deepCleaningScope.kitchen.included },
      { h2: deepCleaningScope.bathroom.title, list: deepCleaningScope.bathroom.included },
      {
        h2: "Extras you can add",
        list: Object.values(deepCleaningScope).flatMap((s) =>
          s.extras.map((e) => `${e.name}: $${e.price}${e.unit ? ` ${e.unit}` : ""}`)
        ),
      },
      {
        h2: "Price",
        body: [
          () =>
            `A deep clean starts at $${fromPrice("deep")} for a 1-bedroom apartment. Houses cost ${HOUSE} more, and you pay after the cleaning.`,
        ],
      },
    ],
    faq: () => [
      {
        question: "Is the inside of the oven included in a deep clean?",
        answer: "Yes, inside the oven and the fridge are both included.",
      },
      {
        question: "Are windows included?",
        answer: `The first ${FREE_WINDOWS_WHEN_INCLUDED} interior windows are included. More can be added in the calculator.`,
      },
    ],
    related: [DEEP, { href: "/guides/deep-cleaning-vs-regular-cleaning", label: "Deep vs regular cleaning" }, CALC],
  },

  {
    slug: "house-cleaning-prices-los-angeles",
    title: "How Much Does House Cleaning Cost in Los Angeles?",
    metaTitle: "House Cleaning Prices in Los Angeles (Real Price List)",
    description: () =>
      `Real house cleaning prices on the LA Westside: regular cleaning from $${fromPrice("standard")}, deep cleaning from $${fromPrice("deep")}, move-in/move-out from $${fromPrice("move")}, by home size.`,
    published: "2026-11-19",
    updated: "2026-11-19",
    answer: () =>
      `At Playa Cleaning, a regular clean starts at $${fromPrice("standard")}, a deep clean at $${fromPrice("deep")} and a move-in or move-out clean at $${fromPrice("move")}, all for a 1-bedroom apartment. The price grows with bedrooms and bathrooms, houses cost ${HOUSE} more than apartments, and weekly plans save ${pct(FREQUENCY_DISCOUNTS.WEEKLY)}.`,
    sections: [
      {
        h2: "Prices by home size (apartments)",
        table: () => ({
          head: ["Home size", "Regular", "Deep", "Move-in / out"],
          rows: SIZE_ROWS.map((r) => [
            r.label,
            `$${priceFor("standard", r.beds, r.baths)}`,
            `$${priceFor("deep", r.beds, r.baths)}`,
            `$${priceFor("move", r.beds, r.baths)}`,
          ]),
        }),
      },
      {
        h2: "What changes the price",
        list: [
          "Bedrooms and bathrooms",
          `Apartment or house (houses are ${HOUSE} more)`,
          "Regular, deep or move-in/move-out",
          "Extras like inside the cabinets, blinds or interior windows",
          `How often: weekly saves ${pct(FREQUENCY_DISCOUNTS.WEEKLY)}, every other week ${pct(FREQUENCY_DISCOUNTS.BIWEEKLY)}`,
        ],
      },
      {
        h2: "How paying works",
        body: [
          () =>
            `You pay after the cleaning. You can also hold your date with a $${DEPOSIT_AMOUNT} deposit or pay in full when you book. The calculator shows your exact price before you book.`,
        ],
      },
    ],
    faq: () => [
      {
        question: "How much is a deep clean for a 2-bedroom apartment in LA?",
        answer: `$${priceFor("deep", "2", "1")} for 2 bed / 1 bath and $${priceFor("deep", "2", "2")} for 2 bed / 2 bath at Playa Cleaning.`,
      },
      {
        question: "Do you charge by the hour?",
        answer: "Prices are flat by home size and the extras you pick, so you know the total before the visit. Only a few extras, like wall washing, are priced per hour.",
      },
    ],
    related: [CALC, DEEP, REG],
  },

  {
    slug: "how-often-to-deep-clean",
    title: "How Often Should You Deep Clean Your Home?",
    metaTitle: "How Often Should You Deep Clean Your Home?",
    description: () =>
      "How often to deep clean a home, by room and by lifestyle (pets, kids, allergies), from a Los Angeles house cleaner.",
    published: "2026-11-19",
    updated: "2026-11-19",
    answer: () =>
      "Most homes need one deep clean to start and then a few a year, with regular cleaning in between. Homes with pets, kids or allergies do better with a deep clean every two to three months. Kitchens and bathrooms build up fastest, so they set the pace.",
    sections: [
      {
        h2: "A simple schedule",
        list: [
          "Weekly or every other week: regular cleaning (floors, dust, kitchen, bathrooms)",
          "Every 2–3 months with pets, kids or allergies: deep clean",
          "A few times a year otherwise: deep clean",
          "Every move: move-in or move-out clean",
        ],
      },
      {
        h2: "Signs it's time",
        list: [
          "Dust on baseboards, vents and fan blades",
          "Grease on cabinet fronts and the hood",
          "Dark grout or water marks on the shower glass",
          "Pet hair in corners and under furniture",
        ],
      },
    ],
    faq: () => [
      {
        question: "Do I need a deep clean if I have a regular cleaner?",
        answer:
          "A few times a year, yes. Regular cleaning covers the surfaces you use every day; a deep clean covers what builds up slowly.",
      },
    ],
    related: [DEEP, { href: "/services/pet-hair-cleaning", label: "Pet hair deep clean" }, REG],
  },

  {
    slug: "how-to-prepare-for-a-house-cleaner",
    title: "How to Prepare for a House Cleaner: 7 Simple Steps",
    metaTitle: "How to Prepare for a House Cleaner (7 Simple Steps)",
    description: () =>
      "What to do before your house cleaner arrives: access, parking, pets, clutter and what to tell them, so you get the most from the visit.",
    published: "2026-11-19",
    updated: "2026-11-19",
    answer: () =>
      "Before a cleaner comes, sort out access (key, code or front desk), parking, and your pets; pick up clothes and clutter from floors and counters; and tell the cleaner which rooms and spots matter most to you. The cleaner brings the supplies.",
    sections: [
      {
        h2: "The 7 steps",
        list: [
          "Access: share a door code, leave a key, or add the cleaner as a guest at the front desk",
          "Parking: a guest spot, driveway or the best nearby street",
          "Pets: let me know about them; a closed room or a walk works for nervous pets",
          "Clutter: pick up clothes, toys and papers so surfaces can be cleaned",
          "Dishes: put away what you can; a load of dishes is included in a regular clean",
          "Priorities: name the rooms or spots that matter most",
          "Valuables and fragile items: put them away",
        ],
      },
      {
        h2: "What I bring",
        body: [
          "I bring every supply, microfiber cloths and a HEPA vacuum. You can stay home or be out during the visit, whichever suits you.",
        ],
      },
    ],
    faq: () => [
      {
        question: "Should I tidy up before the cleaner comes?",
        answer: "Picking up clutter helps the cleaner spend the time on cleaning. You don't need to clean anything.",
      },
      {
        question: "Do I need to be home?",
        answer: "No. Many clients leave a key, a door code or a key at the front desk.",
      },
    ],
    related: [REG, DEEP, { href: "/guarantee", label: "Our guarantee" }],
  },

  {
    slug: "keep-your-home-clean-between-cleanings",
    title: "How to Keep Your Home Clean Between Cleanings",
    metaTitle: "How to Keep Your Home Clean Between Cleanings",
    description: () =>
      "Ten-minute habits that keep a home clean between professional cleanings: kitchen, bathroom, floors and dust, from Alicia at Playa Cleaning.",
    published: "2026-11-19",
    updated: "2026-11-19",
    answer: () =>
      "Do small things daily: wipe the stovetop after cooking, squeegee the shower glass after each shower, put things back where they live, and run the vacuum on high-traffic floors twice a week. These ten-minute habits keep a home looking clean between visits.",
    sections: [
      {
        h2: "Kitchen",
        list: [
          "Wipe the stovetop after cooking, while it's warm",
          "Empty the sink every night",
          "Wipe the fridge door handle and the microwave once a week",
        ],
      },
      {
        h2: "Bathroom",
        list: [
          "Squeegee the shower glass after each shower",
          "Wipe the floor by the shower door",
          "Pick up hair from the sink and floor; it's what makes a bathroom look dirty",
        ],
      },
      {
        h2: "Floors and dust",
        list: [
          "Vacuum the entry and kitchen twice a week",
          "Dry-dust light fixtures with a microfiber cloth, with the light off and cool",
          "Shoes off at the door",
        ],
      },
    ],
    faq: () => [
      {
        question: "What makes a home look dirty fastest?",
        answer: "Hair in the bathroom, water marks on glass, and crumbs on kitchen floors and counters.",
      },
    ],
    related: [REG, DEEP],
  },
]

export const GUIDE_BY_SLUG: Record<string, Guide> = Object.fromEntries(
  GUIDES.map((g) => [g.slug, g])
)

