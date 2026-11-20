/**
 * PRICING SOURCE OF TRUTH
 */
import {
  Refrigerator,
  Cookie,
  Eye,
  Move,
  Waves,
  Zap,
  ShieldCheck,
  Fence,
  BedDouble,
  Wind,
  Layers,
} from "lucide-react"

// --- TYPES ---

export interface PricingMatrix {
  readonly [bedrooms: string]: {
    readonly [bathrooms: string]: number
  }
}

export interface PricingData {
  STANDARD: PricingMatrix
  DEEP: PricingMatrix
}

type BedCount = string
type BathCount = string

// --- MATRICES & DISCOUNTS ---

export const PRICING_MATRICES: PricingData = {
  STANDARD: {
    "1": { "1": 205, "2": 240, "3": 270 },
    "2": { "1": 230, "2": 230, "3": 265, "4": 295 },
    "3": { "1": 265, "2": 290, "3": 320, "4": 350 },
    "4": { "2": 340, "3": 370, "4": 400, "5+": 430 },
    "5+": { "3": 450, "4": 480, "5+": 515 },
  },
  DEEP: {
    "1": { "1": 280, "2": 310, "3": 340 },
    "2": { "1": 320, "2": 320, "3": 350, "4": 380 },
    "3": { "1": 380, "2": 410, "3": 465, "4": 470 },
    "4": { "2": 490, "3": 505, "4": 550, "5+": 580 },
    "5+": { "3": 620, "4": 585, "5+": 635 },
  },
} as const

export const FREQUENCY_DISCOUNTS = {
  WEEKLY: 0.2,
  BIWEEKLY: 0.15,
  MONTHLY: 0,
} as const

// --- HOME TYPE ---
// Houses take more work than an apartment with the same rooms.
// The price for the rooms is multiplied by this factor and rounded to $5.

export const HOME_TYPES = {
  apartment: { label: "Apartment / Condo", multiplier: 1 },
  house: { label: "House", multiplier: 1.2 },
} as const

export type HomeType = keyof typeof HOME_TYPES

/** Rounds to the nearest $5 */
export const roundTo5 = (n: number) => Math.round(n / 5) * 5

// --- ADDONS ---

export const PRICING_ADDONS = {
  moveMultiplier: 1.2,
  addons: {
    fridge: { label: "Inside Fridge", price: 35, icon: Refrigerator },
    oven: { label: "Inside Oven", price: 35, icon: Cookie },
    moveAppliances: { label: "Move Fridge/Oven", price: 60, icon: Move },
    pets: { label: "Patio/Balcony", price: 45, icon: Fence },
    windows: { label: "Interior Windows", price: 15, icon: Waves },
    blinds: { label: "Hand-Wipe Blinds", price: 20, icon: Eye },
    cabinets: { label: "Inside Cabinets", price: 45, icon: Zap },
    microwave: { label: "Inside Microwave", price: 15, icon: Zap },
    limescale: {
      label: "Limescale & Rust Removal",
      price: 40,
      icon: ShieldCheck,
    },
    linen: { label: "Change Bed Linen", price: 20, icon: BedDouble },
    ceilingFan: { label: "Ceiling Fan", price: 10, icon: Wind },
    baseboards: { label: "Baseboards", price: 15, icon: Layers },
  },
}

// --- SCOPES ---
// The "what's included" lists on service pages. Prices of extras come from
// PRICING_ADDONS (what the calculator charges), and which add-ons a service
// includes comes from INCLUSIONS, so the lists always match the calculator.
// Extras the calculator doesn't sell have their price here.

export const FREE_WINDOWS_WHEN_INCLUDED = 5

export const INCLUSIONS: Record<string, string[]> = {
  standard: [],
  deep: ["oven", "windows", "fridge"],
  move: ["oven", "windows", "fridge", "moveAppliances"],
}

type AddonKey = keyof typeof PRICING_ADDONS.addons

export interface ScopeItem {
  name: string
  price: number
  unit: string
  addon?: AddonKey
}
export interface ScopeSection {
  title: string
  included: string[]
  extras: ScopeItem[]
}
export type Scope = Record<string, ScopeSection>

function addon(key: AddonKey, unit = "", name?: string): ScopeItem {
  const a = PRICING_ADDONS.addons[key]
  return { name: name ?? a.label, price: a.price, unit, addon: key }
}

/** How an add-on reads in the "included" list when the service includes it */
const INCLUDED_TEXT: Partial<Record<AddonKey, string>> = {
  windows: `Interior windows (up to ${FREE_WINDOWS_WHEN_INCLUDED})`,
  fridge: "Inside fridge & freezer",
  oven: "Inside oven",
  moveAppliances: "Fridge & stove pulled out, cleaned behind and under",
}

/** Moves the add-ons a service includes from "extras" to "included". */
function forService(scope: Scope, type: string): Scope {
  const inc = INCLUSIONS[type] ?? []
  return Object.fromEntries(
    Object.entries(scope).map(([key, sec]) => {
      const moved = sec.extras.filter((e) => e.addon && inc.includes(e.addon))
      return [
        key,
        {
          ...sec,
          included: [...sec.included, ...moved.map((e) => INCLUDED_TEXT[e.addon!] ?? e.name)],
          extras: sec.extras.filter((e) => !moved.includes(e)),
        },
      ]
    })
  )
}

const standardList: Scope = {
  general: {
    title: "Entire Apartment",
    included: [
      "Mop & vacuum floors",
      "Clean rugs & carpets",
      "Dust furniture & surfaces",
      "Clean mirrors & glass",
      "Make the beds",
      "Tidy up & fold clothes",
      "Take out the trash",
    ],
    extras: [
      addon("windows", "per window"),
      addon("blinds", "per window"),
      addon("linen", "per bed"),
      addon("ceilingFan", "ea"),
      addon("baseboards", "per room"),
      addon("pets"),
      { name: "Pet Hair Removal", price: 35, unit: "" },
      { name: "Ironing", price: 40, unit: "per hour" },
    ],
  },
  kitchen: {
    title: "Kitchen",
    included: [
      "Wash the sink",
      "Wipe countertops",
      "Clean stovetop",
      "Wipe dining table",
      "Wash a load of dishes",
    ],
    extras: [addon("fridge"), addon("oven"), addon("microwave"), addon("cabinets")],
  },
  bathroom: {
    title: "Bathroom & Toilet",
    included: [
      "Scrub bathtub or shower",
      "Clean the sink",
      "Sanitize the toilet",
      "Clean the bidet",
    ],
    extras: [
      addon("limescale", "", "Limescale Removal"),
      { name: "Clean Pet Litter Box", price: 15, unit: "" },
    ],
  },
}

const deepList: Scope = {
  general: {
    title: "Living Space Restoration",
    included: [
      "Detail all baseboards (hand-wiped)",
      "Deep vacuuming of edges & upholstery crevices",
      "Clean all window tracks & sills",
      "Dust & wipe all door frames & light switches",
      "Sanitize high-touch surfaces",
      "Dust ceiling fans & fixtures",
      "Detail all mirrors and glass",
      "Vacuum under accessible furniture",
    ],
    extras: [
      addon("windows", "per window"),
      addon("blinds", "per window"),
      addon("pets"),
      { name: "Wall Washing", price: 60, unit: "per hour" },
      { name: "HVAC Vent Sanitization", price: 10, unit: "per vent" },
    ],
  },
  kitchen: {
    title: "Kitchen Heavy Degreasing",
    included: [
      "Inside Microwave (Deep Clean)",
      "Stovetop & Hood Filter degreasing",
      "Exterior of all appliances polished",
      "Deep scrub of sink & faucet",
      "Countertop crevices detailed",
      "Cabinet exteriors hand-wiped",
      "Trash can interior sanitized",
    ],
    extras: [
      addon("oven"),
      addon("fridge"),
      addon("moveAppliances"),
      addon("cabinets", "", "Inside Cabinets (emptied first)"),
    ],
  },
  bathroom: {
    title: "Bathroom Scale & Mold Removal",
    included: [
      "Detailed tile & grout scrub",
      "Limescale removal from fixtures",
      "Inside medicine cabinets wiped",
      "Vanity drawers vacuumed and wiped",
      "Shower glass restoration",
      "Toilet base & behind-tank sanitization",
    ],
    extras: [
      { name: "Grout Steam Cleaning", price: 65, unit: "per bath" },
      { name: "Exhaust Fan Deep Clean", price: 15, unit: "" },
    ],
  },
}

export const baseCleaningScope = forService(standardList, "standard")
export const deepCleaningScope = forService(deepList, "deep")
export const moveCleaningScope = forService(deepList, "move")

export const upholsteryScope = {
  sofa: {
    title: "Sofa & Sectional",
    included: [
      "High-pressure steam extraction",
      "Eco-friendly pre-treatment",
      "Fabric-safe stain removal",
      "Deodorizing treatment",
    ],
    extras: [
      { name: "Fabric Protector", price: 45, unit: "per sofa" },
      { name: "Deep Pet Odor Treatment", price: 50, unit: "" },
    ],
  },
  mattress: {
    title: "Mattresses & Rugs",
    included: [
      "UV Sanitization",
      "Dust mite removal",
      "Steam cleaning",
      "Anti-allergen finish",
    ],
    extras: [{ name: "Pillow Sanitization", price: 15, unit: "per pc" }],
  },
  technical: {
    title: "Equipment & Tech",
    included: [
      "Industrial Mytee Solution Hose",
      "High-heat steam (210°F)",
      "Non-toxic cleaning agents",
    ],
    extras: [],
  },
}

// --- HELPER FUNCTIONS ---

export function getRegularPricingRow(beds: BedCount, baths: BathCount) {
  const bedEntry = PRICING_MATRICES.STANDARD[beds]
  const base = (bedEntry as Record<string, number>)[baths] || 0

  return {
    label: `${beds} Bed ${baths} Bath`,
    weekly: roundTo5(base * (1 - FREQUENCY_DISCOUNTS.WEEKLY)),
    biweekly: roundTo5(base * (1 - FREQUENCY_DISCOUNTS.BIWEEKLY)),
    monthly: base,
  }
}

export function getScopeBySlug(slug: string) {
  switch (slug) {
    case "upholstery-cleaning":
    case "carpet-cleaning":
    case "sofa-cleaning":
      return upholsteryScope
    case "deep-cleaning":
      return deepCleaningScope
    case "move-out-cleaning":
    case "move-in-cleaning":
      return moveCleaningScope
    default:
      return baseCleaningScope
  }
}

// Add this to the bottom of app/data/pricing.ts
export const DEEP_CLEANING_ADDONS = [
  {
    item: PRICING_ADDONS.addons.oven.label,
    price: PRICING_ADDONS.addons.oven.price,
    displayPrice: `$${PRICING_ADDONS.addons.oven.price}`,
    desc: "Heavy degreasing & scrub",
  },
  {
    item: PRICING_ADDONS.addons.fridge.label,
    price: PRICING_ADDONS.addons.fridge.price,
    displayPrice: `$${PRICING_ADDONS.addons.fridge.price}`,
    desc: "Sanitization & organization",
  },
  {
    item: PRICING_ADDONS.addons.cabinets.label,
    price: PRICING_ADDONS.addons.cabinets.price,
    displayPrice: `$${PRICING_ADDONS.addons.cabinets.price}`,
    desc: "Vacuum & hand-wipe",
  },
  {
    item: PRICING_ADDONS.addons.windows.label,
    price: PRICING_ADDONS.addons.windows.price,
    displayPrice: `$${PRICING_ADDONS.addons.windows.price}/ea`,
    desc: "Streak-free detail",
  },
  {
    item: PRICING_ADDONS.addons.baseboards.label,
    price: PRICING_ADDONS.addons.baseboards.price,
    displayPrice: `$${PRICING_ADDONS.addons.baseboards.price}/rm`,
    desc: "Hand-scrubbed finish",
  },
] as const
