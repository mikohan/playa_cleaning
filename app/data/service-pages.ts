/**
 * Extra content for service pages: a short direct answer for each CMS
 * service, and the full content of the size and situation pages that live
 * only in code (/services/<slug> for slugs in LANDING_PAGES).
 * Prices are never typed here: they come from lib/service-pricing.ts.
 * Voice: Alicia, first person, plain words, only real facts.
 */
import { ServiceType } from "@/lib/booking"
import { fromPrice, priceFor } from "@/lib/service-pricing"
import {
  FREQUENCY_DISCOUNTS,
  HOME_TYPES,
  PRICING_ADDONS,
  baseCleaningScope,
  deepCleaningScope,
} from "@/app/data/pricing"
import { DEPOSIT_AMOUNT, FREE_WINDOWS_WHEN_INCLUDED } from "@/lib/booking"

/** Price of an extra from the scope lists in pricing.ts, by name */
function extra(name: string): number {
  for (const scope of [baseCleaningScope, deepCleaningScope])
    for (const sec of Object.values(scope))
      for (const e of sec.extras) if (e.name === name) return e.price
  throw new Error(`No extra named ${name} in pricing.ts`)
}
const CABINETS = () => PRICING_ADDONS.addons.cabinets.price
const pct = (n: number) => `${Math.round(n * 100)}%`
const HOUSE = pct(HOME_TYPES.house.multiplier - 1)
const WEEKLY = pct(FREQUENCY_DISCOUNTS.WEEKLY)
const BIWEEKLY = pct(FREQUENCY_DISCOUNTS.BIWEEKLY)
import type { RelatedLink } from "@/components/service-blocks/RelatedLinks"

type Faq = { question: string; answer: string }
type CtaService = "standard" | "deep" | "move" | "post"

export interface ServiceExtra {
  priceType: ServiceType | null // null: no price table (custom quote)
  answer: () => string
  related: RelatedLink[]
}

const SIZE_LINKS: RelatedLink[] = [
  { href: "/services/studio-apartment-cleaning", label: "Studio cleaning" },
  { href: "/services/1-bedroom-apartment-cleaning", label: "1-bedroom cleaning" },
  { href: "/services/2-bedroom-apartment-cleaning", label: "2-bedroom cleaning" },
  { href: "/services/3-bedroom-apartment-cleaning", label: "3-bedroom cleaning" },
]
const SITUATION_LINKS: RelatedLink[] = [
  { href: "/services/after-party-cleaning", label: "After-party cleaning" },
  { href: "/services/before-baby-cleaning", label: "Cleaning before a baby" },
  { href: "/services/pet-hair-cleaning", label: "Pet hair deep clean" },
  { href: "/services/bathroom-deep-cleaning", label: "Bathroom deep clean" },
]
const MAIN_LINKS: RelatedLink[] = [
  { href: "/services/deep-cleaning", label: "Deep cleaning" },
  { href: "/services/move-in-cleaning", label: "Move-in cleaning" },
  { href: "/services/move-out-cleaning", label: "Move-out cleaning" },
  { href: "/services/standard-cleaning", label: "Regular cleaning" },
]

// ─────────────────────────────────────────────────────────────
// Short answers for the CMS service pages
// ─────────────────────────────────────────────────────────────

export const SERVICE_EXTRAS: Record<string, ServiceExtra> = {
  "deep-cleaning": {
    priceType: "deep",
    answer: () =>
      `A deep clean is a top-to-bottom reset for a home that hasn't had a professional clean in a while. I hand-wipe baseboards, door frames and switches, degrease the kitchen, clean inside the oven and fridge, scrub tile and grout, and clean up to ${FREE_WINDOWS_WHEN_INCLUDED} interior windows. It starts at $${fromPrice("deep")} for a 1-bedroom apartment, and you pay after the cleaning.`,
    related: [...MAIN_LINKS.filter((l) => !l.href.endsWith("/deep-cleaning")), ...SITUATION_LINKS],
  },
  "move-in-cleaning": {
    priceType: "move",
    answer: () =>
      `Move-in cleaning gets an empty home ready before your things arrive: inside the oven and fridge, behind and under the fridge and stove, cabinet fronts, baseboards, bathrooms and floors. Inside the cabinets is a $${CABINETS()} extra. Empty rooms are the easiest to clean well, so this is the best time to do it. It starts at $${fromPrice("move")} for a 1-bedroom apartment, and you pay after the cleaning.`,
    related: [
      { href: "/guides/move-in-cleaning-checklist", label: "Move-in cleaning checklist" },
      ...MAIN_LINKS.filter((l) => !l.href.endsWith("/move-in-cleaning")),
    ],
  },
  "move-out-cleaning": {
    priceType: "move",
    answer: () =>
      `Move-out cleaning is the deep clean landlords look for at the final walk-through: inside the oven and fridge, behind the fridge and stove, cabinet fronts, baseboards, bathrooms and floors. Inside the cabinets is a $${CABINETS()} extra. It starts at $${fromPrice("move")} for a 1-bedroom apartment, and you pay after the cleaning.`,
    related: [
      { href: "/guides/move-out-cleaning-checklist-deposit", label: "Move-out checklist for your deposit" },
      ...MAIN_LINKS.filter((l) => !l.href.endsWith("/move-out-cleaning")),
    ],
  },
  "standard-cleaning": {
    priceType: "standard",
    answer: () =>
      `Regular cleaning keeps a home clean week to week: floors, dust, kitchen counters and stovetop, the sink, bathrooms, beds and trash. It starts at $${fromPrice("standard")} for a 1-bedroom apartment. Weekly and every-other-week plans cost less per visit, and you pay after the cleaning.`,
    related: [...MAIN_LINKS.filter((l) => !l.href.endsWith("/standard-cleaning")), ...SIZE_LINKS],
  },
  "house-cleaning": {
    priceType: "standard",
    answer: () =>
      `House cleaning covers every room: floors, dust, the kitchen, bathrooms, beds and trash, the same list as an apartment, sized for a house. A regular house clean starts at $${fromPrice("standard", "house")} and a deep clean at $${fromPrice("deep", "house")}. You pay after the cleaning.`,
    related: [...MAIN_LINKS, ...SIZE_LINKS],
  },
  "apartment-cleaning": {
    priceType: "standard",
    answer: () =>
      `Apartment cleaning starts at $${fromPrice("standard")} for a studio or 1-bedroom, and a deep clean at $${fromPrice("deep")}. I bring all the supplies and a HEPA vacuum, and you pay after the cleaning.`,
    related: [...SIZE_LINKS, ...MAIN_LINKS],
  },
  "same-day-cleaning": {
    priceType: "standard",
    answer: () =>
      `Need a clean today? Call or text (424) 356-2343 and I'll tell you right away if I have a slot. Same-day visits cost the same as any other day: from $${fromPrice("standard")} for a regular clean and $${fromPrice("deep")} for a deep clean.`,
    related: MAIN_LINKS,
  },
  "kitchen-detailing": {
    priceType: "deep",
    answer: () =>
      `Kitchen detailing is the kitchen part of a deep clean done in full: degreasing the stovetop and hood filter, inside the microwave, the sink and faucet, countertop edges and cabinet fronts. Inside the oven and fridge are included in a deep clean, which starts at $${fromPrice("deep")}.`,
    related: [...MAIN_LINKS, { href: "/services/bathroom-deep-cleaning", label: "Bathroom deep clean" }],
  },
  "airbnb-cleaning": {
    priceType: "standard",
    answer: () =>
      `Airbnb cleaning gets a rental ready for the next guest: fresh beds, a clean kitchen and bathrooms, floors and trash. Prices follow the same list as a regular clean, from $${fromPrice("standard")} for a 1-bedroom. Text (424) 356-2343 to set up turnovers.`,
    related: MAIN_LINKS,
  },
  "post-construction-cleaning": {
    priceType: null,
    answer: () =>
      `Post-construction cleaning removes the fine dust a renovation leaves on every surface, inside cabinets and in window tracks. Every job is different, so it's priced as a custom quote: text (424) 356-2343 with a few photos and I'll reply with a price.`,
    related: MAIN_LINKS,
  },
}

// ─────────────────────────────────────────────────────────────
// Size and situation pages (only in code)
// ─────────────────────────────────────────────────────────────

export interface LandingPage {
  slug: string
  name: string
  metaTitle: string
  metaDescription: () => string
  h1: string
  sub: string
  answer: () => string
  priceType: ServiceType
  scopeSlug: "standard-cleaning" | "deep-cleaning"
  cta: CtaService
  sections: { h2: string; paragraphs: (() => string)[]; list?: string[] }[]
  faq: () => Faq[]
  related: RelatedLink[]
}

const p = priceFor

function sizePage(
  slug: string,
  label: string,
  beds: string,
  baths: string[],
  nameShort: string
): LandingPage {
  const reg = () => baths.map((b) => `$${p("standard", beds, b)} (${beds} bed / ${b} bath)`).join(" or ")
  const deep = () => baths.map((b) => `$${p("deep", beds, b)}`).join(" or ")
  return {
    slug,
    name: `${label} Cleaning`,
    metaTitle: `${label} Cleaning in Los Angeles | Playa Cleaning`,
    metaDescription: () =>
      `${label} cleaning on the LA Westside from $${p("standard", beds, baths[0])}. Regular or deep clean, all supplies included, pay after the cleaning. Rated 4.9 on Google.`,
    h1: `${label} Cleaning in Los Angeles`,
    sub: `Regular and deep cleaning for ${nameShort}s on the Westside, done by Alicia herself.`,
    answer: () =>
      `A regular clean of a ${nameShort} costs ${reg()}, and a deep clean ${deep()}. A house of the same size costs ${HOUSE} more. I bring every supply and a HEPA vacuum, and you pay after the cleaning.`,
    priceType: "standard",
    scopeSlug: "standard-cleaning",
    cta: "standard",
    sections: [
      {
        h2: `Regular or deep clean for your ${nameShort}?`,
        paragraphs: [
          () =>
            `If your ${nameShort} had a professional clean in the last month or two, a regular clean keeps it that way: floors, dust, the kitchen, the bathroom, beds and trash.`,
          () =>
            `If it has been longer, or it's your first visit with me, book a deep clean. I add the parts a regular clean skips: baseboards by hand, door frames and switches, inside the oven and fridge, tile and grout, and up to ${FREE_WINDOWS_WHEN_INCLUDED} interior windows. After one deep clean, regular visits keep it easy.`,
        ],
      },
      {
        h2: "What makes the price",
        paragraphs: [
          () =>
            `The price depends on bedrooms and bathrooms, and on whether it's an apartment or a house. Extras like inside cabinets, blinds or a patio are added in the calculator, so you see the full price before you book. Weekly plans save ${WEEKLY} and every-other-week plans save ${BIWEEKLY}.`,
        ],
      },
    ],
    faq: () => [
      {
        question: `How much does it cost to clean a ${nameShort}?`,
        answer: `A regular clean costs ${reg()}. A deep clean costs ${deep()}. Houses cost ${HOUSE} more than apartments of the same size.`,
      },
      {
        question: "Do I need to be home?",
        answer:
          "No. Many clients give a key, a door code or leave a key with the front desk. We agree on it when we confirm the date.",
      },
      {
        question: "Do you bring the supplies?",
        answer:
          "Yes. I bring all supplies, microfiber cloths and a HEPA vacuum. You don't need to have anything ready.",
      },
      {
        question: "When do I pay?",
        answer:
          `After the cleaning. You can also leave a $${DEPOSIT_AMOUNT} deposit or pay in full when you book. Cancel at least a day before and there is no charge.`,
      },
    ],
    related: [...SIZE_LINKS.filter((l) => !l.href.includes(slug)), ...MAIN_LINKS],
  }
}

export const LANDING_PAGES: Record<string, LandingPage> = {
  "studio-apartment-cleaning": sizePage("studio-apartment-cleaning", "Studio Apartment", "1", ["1"], "studio"),
  "1-bedroom-apartment-cleaning": sizePage("1-bedroom-apartment-cleaning", "1-Bedroom Apartment", "1", ["1", "2"], "1-bedroom apartment"),
  "2-bedroom-apartment-cleaning": sizePage("2-bedroom-apartment-cleaning", "2-Bedroom Apartment", "2", ["1", "2"], "2-bedroom apartment"),
  "3-bedroom-apartment-cleaning": sizePage("3-bedroom-apartment-cleaning", "3-Bedroom Apartment", "3", ["2", "3"], "3-bedroom apartment"),

  "after-party-cleaning": {
    slug: "after-party-cleaning",
    name: "After-Party Cleaning",
    metaTitle: "After-Party Cleaning in Los Angeles | Playa Cleaning",
    metaDescription: () =>
      `After-party cleaning on the LA Westside: sticky floors, kitchen, bathrooms and trash done the next day. From $${fromPrice("deep")}, pay after the cleaning.`,
    h1: "After-Party Cleaning in Los Angeles",
    sub: "You had the party. I'll handle the morning after.",
    answer: () =>
      `After a party I clean the sticky floors, wipe every counter and table, clean the kitchen and stovetop, wash a load of dishes, clean the bathrooms and take out all the trash. Most homes need a deep clean after a big party: from $${fromPrice("deep")} for a 1-bedroom apartment. You pay after the cleaning.`,
    priceType: "deep",
    scopeSlug: "deep-cleaning",
    cta: "deep",
    sections: [
      {
        h2: "What I clean after a party",
        paragraphs: [
          () =>
            "Spills dry fast and get sticky, so I start with floors and counters, then the kitchen and bathrooms. Glasses and dishes go in a wash, trash and bottles go out, and I finish with the spots guests touch most: door handles, switches and the fridge door.",
        ],
        list: [
          "Sticky floors mopped and vacuumed",
          "Counters, tables and the stovetop wiped and degreased",
          "A load of dishes washed",
          "Bathrooms cleaned and sanitized",
          "All trash and bottles taken out",
          "Door handles, switches and the fridge door wiped",
        ],
      },
      {
        h2: "Book it before the party",
        paragraphs: [
          () =>
            "The morning after a weekend is the busiest time. Book the cleaning when you plan the party and pick the next morning, and you won't have to think about it again.",
        ],
      },
    ],
    faq: () => [
      {
        question: "How much does after-party cleaning cost?",
        answer: `It's priced like a deep clean: from $${fromPrice("deep")} for a 1-bedroom apartment, by bedrooms and bathrooms. A house costs ${HOUSE} more.`,
      },
      {
        question: "Can you come the next morning?",
        answer: "Yes, if the slot is free. The best way is to book the morning after when you plan the party.",
      },
      {
        question: "Do you wash the dishes?",
        answer: "A load of dishes is included. If there will be more, tell me when you book so I plan for it.",
      },
    ],
    related: [...MAIN_LINKS, { href: "/services/same-day-cleaning", label: "Same-day cleaning" }],
  },

  "before-baby-cleaning": {
    slug: "before-baby-cleaning",
    name: "Cleaning Before a Baby Arrives",
    metaTitle: "Deep Cleaning Before a Baby Arrives | Playa Cleaning LA",
    metaDescription: () =>
      `A deep clean before your baby comes home: dust, kitchen, bathrooms and floors, pet-safe products, HEPA vacuum. From $${fromPrice("deep")}, pay after the cleaning.`,
    h1: "Deep Cleaning Before Your Baby Arrives",
    sub: "A calm, clean home for the first weeks with your newborn.",
    answer: () =>
      `Before a baby comes home I do a full deep clean: dust on every surface and fixture, baseboards by hand, the kitchen degreased with the oven and fridge cleaned inside, bathrooms scrubbed, and every floor vacuumed with a HEPA vacuum that keeps the dust in. It starts at $${fromPrice("deep")} for a 1-bedroom apartment, and you pay after the cleaning.`,
    priceType: "deep",
    scopeSlug: "deep-cleaning",
    cta: "deep",
    sections: [
      {
        h2: "Why a deep clean before the baby",
        paragraphs: [
          () =>
            "In the first weeks you won't have time to clean, and you'll want the air and the floors as clean as possible. A deep clean in the last weeks before the due date gets the dust out of the places that collect it most: baseboards, vents, fans, under furniture and window sills.",
        ],
      },
      {
        h2: "Rooms I pay extra attention to",
        paragraphs: [],
        list: [
          "The nursery: dust on shelves, the crib area and window sills",
          "The kitchen: inside the fridge, the counters and the sink",
          "Bathrooms: tub, sink and toilet sanitized",
          "Floors: every room vacuumed with a HEPA vacuum and mopped",
        ],
      },
    ],
    faq: () => [
      {
        question: "When should I book it?",
        answer: "In the last few weeks before the due date, so the home stays clean when you come back from the hospital.",
      },
      {
        question: "Are your products safe?",
        answer: "I use pet- and kid-safe products and a HEPA vacuum. If you want a certain product used or skipped, tell me and I'll follow it.",
      },
      {
        question: "How much does it cost?",
        answer: `It's priced like a deep clean: from $${fromPrice("deep")} for a 1-bedroom apartment. Houses cost ${HOUSE} more.`,
      },
    ],
    related: [...MAIN_LINKS, { href: "/services/pet-hair-cleaning", label: "Pet hair deep clean" }],
  },

  "pet-hair-cleaning": {
    slug: "pet-hair-cleaning",
    name: "Pet Hair Deep Cleaning",
    metaTitle: "Pet Hair Cleaning in Los Angeles | Playa Cleaning",
    metaDescription: () =>
      `Deep cleaning for homes with dogs and cats: hair off floors, furniture and baseboards with a HEPA vacuum, pet-safe products. From $${fromPrice("deep")}, pay after.`,
    h1: "Pet Hair Deep Cleaning in Los Angeles",
    sub: "For homes with dogs and cats. I love pets and work around them calmly.",
    answer: () =>
      `For homes with pets I do a deep clean with extra time on hair: floors and rugs with a HEPA vacuum, furniture surfaces, baseboards and corners where hair collects, plus the usual kitchen and bathrooms. Pet hair removal is a $${extra("Pet Hair Removal")} extra on a regular clean, and a deep clean starts at $${fromPrice("deep")} for a 1-bedroom apartment. You pay after the cleaning.`,
    priceType: "deep",
    scopeSlug: "deep-cleaning",
    cta: "deep",
    sections: [
      {
        h2: "Where pet hair hides",
        paragraphs: [
          () =>
            "Hair rolls into corners, under the sofa, along baseboards and into rugs. A regular vacuum blows the fine part back into the air. I use a HEPA vacuum, wipe every baseboard by hand and vacuum under the furniture I can reach.",
        ],
      },
      {
        h2: "Your pets during the cleaning",
        paragraphs: [
          () =>
            "Pets can stay home. I work around them calmly and use pet-safe products. If your dog is nervous with new people, a closed room or a walk during the visit works best.",
        ],
      },
    ],
    faq: () => [
      {
        question: "How much does pet hair cleaning cost?",
        answer: `On a regular clean, pet hair removal is a $${extra("Pet Hair Removal")} extra. For homes with a lot of hair, book a deep clean: from $${fromPrice("deep")} for a 1-bedroom apartment.`,
      },
      {
        question: "Can my pets stay home?",
        answer: "Yes. I love pets and work around them. Products are pet-safe.",
      },
      {
        question: "Do you clean couches too?",
        answer: "Hair on couch surfaces is vacuumed during the visit. For a deep fabric clean, ask about upholstery cleaning.",
      },
    ],
    related: [...MAIN_LINKS, { href: "/services/upholstery-cleaning", label: "Upholstery cleaning" }],
  },

  "bathroom-deep-cleaning": {
    slug: "bathroom-deep-cleaning",
    name: "Bathroom Deep Cleaning",
    metaTitle: "Bathroom Deep Cleaning in Los Angeles | Playa Cleaning",
    metaDescription: () =>
      `Bathroom deep cleaning on the LA Westside: tile and grout, limescale on fixtures, shower glass, behind the toilet. Part of a deep clean from $${fromPrice("deep")}.`,
    h1: "Bathroom Deep Cleaning in Los Angeles",
    sub: "Tile, grout, glass and fixtures, cleaned the slow and careful way.",
    answer: () =>
      `A bathroom deep clean covers tile and grout scrubbing, limescale off the faucets and shower head, shower glass, inside the medicine cabinet and vanity drawers, and the toilet base and behind the tank. It's part of every deep clean, which starts at $${fromPrice("deep")} for a 1-bedroom apartment. Grout steam cleaning is a $${extra("Grout Steam Cleaning")} extra per bathroom.`,
    priceType: "deep",
    scopeSlug: "deep-cleaning",
    cta: "deep",
    sections: [
      {
        h2: "What I clean in a bathroom",
        paragraphs: [],
        list: [
          "Tile and grout scrubbed",
          "Limescale removed from faucets and fixtures",
          "Shower glass cleaned",
          "Inside the medicine cabinet and vanity drawers",
          "Toilet base and behind the tank sanitized",
          `Exhaust fan deep clean ($${extra("Exhaust Fan Deep Clean")} extra)`,
        ],
      },
      {
        h2: "A tip to keep it clean",
        paragraphs: [
          () =>
            "Squeegee the shower glass and wipe the floor by the door after each shower. Water marks are what make a bathroom look dirty fastest, and this takes ten seconds.",
        ],
      },
    ],
    faq: () => [
      {
        question: "Can I book only the bathroom?",
        answer: "Bathrooms are part of every clean. For a full bathroom deep clean, book a deep clean; it covers the whole home with the bathroom list above.",
      },
      {
        question: "How much is grout steam cleaning?",
        answer: `$${extra("Grout Steam Cleaning")} per bathroom, added to a deep clean.`,
      },
    ],
    related: [...MAIN_LINKS, { href: "/services/kitchen-detailing", label: "Kitchen detailing" }],
  },
}

export function landingSlugs() {
  return Object.keys(LANDING_PAGES)
}
