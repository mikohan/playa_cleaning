// A/B/C tests on /jobs: headline and Alicia's quote, picked independently.
export const VARIANTS = ["a", "b", "c"] as const
export type Variant = (typeof VARIANTS)[number]

export const HEADLINE_COOKIE = "jobs_h"
export const QUOTE_COOKIE = "jobs_q"
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 90 // 90 days

export function asVariant(v: unknown): Variant | null {
  return typeof v === "string" && (VARIANTS as readonly string[]).includes(v)
    ? (v as Variant)
    : null
}

export function randomVariant(): Variant {
  return VARIANTS[Math.floor(Math.random() * VARIANTS.length)]
}

export const variantIndex = (v: Variant) => VARIANTS.indexOf(v)
