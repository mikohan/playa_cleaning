/**
 * "From $X" prices and per-size prices for service pages.
 * Everything comes from app/data/pricing.ts through calculateQuote(),
 * the same math as the calculator, so a price change there updates
 * every page.
 */
import { calculateQuote, quoteToParams, ServiceType } from "@/lib/booking"
import { HomeType } from "@/app/data/pricing"

/** Home sizes shown in the price table (beds, baths, label) */
export const SIZE_ROWS: { beds: string; baths: string; label: string }[] = [
  { beds: "1", baths: "1", label: "Studio or 1 bed / 1 bath" },
  { beds: "2", baths: "1", label: "2 bed / 1 bath" },
  { beds: "2", baths: "2", label: "2 bed / 2 bath" },
  { beds: "3", baths: "2", label: "3 bed / 2 bath" },
  { beds: "3", baths: "3", label: "3 bed / 3 bath" },
]

export function priceFor(
  type: ServiceType,
  beds: string,
  baths: string,
  home: HomeType = "apartment"
): number {
  return calculateQuote({ beds, baths, type, home, addons: [], windows: 0, blinds: 0 })
    .total
}

/** Lowest price for a service type (1 bed / 1 bath apartment) */
export function fromPrice(type: ServiceType, home: HomeType = "apartment") {
  return priceFor(type, "1", "1", home)
}

/** Link to the booking page with this size already filled in */
export function bookingHref(
  type: ServiceType,
  beds: string,
  baths: string,
  home: HomeType = "apartment"
) {
  const p = quoteToParams({ beds, baths, type, home, addons: [], windows: 0, blinds: 0 })
  return `/booking/confirm?${p.toString()}`
}

export const SERVICE_TYPE_LABEL: Record<ServiceType, string> = {
  standard: "Standard cleaning",
  deep: "Deep cleaning",
  move: "Move-in / move-out cleaning",
}
