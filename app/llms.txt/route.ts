/**
 * /llms.txt: plain facts about Playa Cleaning for AI tools.
 * Built from the same data as the site, so prices and pages stay current.
 */
import { getAllServices } from "@/lib/strapi"
import { fromPrice } from "@/lib/service-pricing"
import { LANDING_PAGES } from "@/app/data/service-pages"
import { CITIES } from "@/app/data/city-pages"
import { getJobCountsByCity } from "@/lib/get-locations"
import { GUIDES } from "@/app/data/guides"
import { getGoogleReviews } from "@/lib/google-reviews"
import { HOME_TYPES, FREQUENCY_DISCOUNTS } from "@/app/data/pricing"

export const revalidate = 3600

const SITE = "https://playacleaning.com"
const pct = (n: number) => `${Math.round(n * 100)}%`

export async function GET() {
  const services = await getAllServices()
  const liveCities = await getJobCountsByCity()
  const GOOGLE_RATING = await getGoogleReviews()
  const lines = [
    "# Playa Cleaning",
    "",
    `> Residential house cleaning in Los Angeles (Playa Vista and the LA Westside). Owner-operated by Alicia. Rated ${GOOGLE_RATING.ratingValue} from ${GOOGLE_RATING.reviewCount} Google reviews.`,
    "",
    "## Facts",
    "- Services: regular cleaning, deep cleaning, move-in and move-out cleaning, apartment and house cleaning",
    "- Area: Playa Vista, Marina del Rey, Westchester, Culver City, Santa Monica, Venice, Mar Vista, Playa del Rey, El Segundo, Redondo Beach and nearby",
    "- Hours: 8 am to 9 pm, 7 days a week",
    "- Phone and text: (424) 356-2343",
    "- Email: order@playacleaning.com",
    "- Insured and bonded. Legal name: Angara Lab LLC, DBA Playa Cleaning",
    "- Payment: after the cleaning (deposit or full payment at booking are optional)",
    "- Guarantee: free re-clean of any area if reported within 24 hours",
    "",
    "## Prices (1-bedroom apartment, flat rate)",
    `- Regular cleaning: from $${fromPrice("standard")}`,
    `- Deep cleaning: from $${fromPrice("deep")}`,
    `- Move-in / move-out cleaning: from $${fromPrice("move")}`,
    `- Houses: ${pct(HOME_TYPES.house.multiplier - 1)} more than apartments of the same size`,
    `- Weekly plans save ${pct(FREQUENCY_DISCOUNTS.WEEKLY)}, every other week ${pct(FREQUENCY_DISCOUNTS.BIWEEKLY)}`,
    `- Exact price for any home: ${SITE}/cleaning-calculator`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${SITE}/services/${s.slug})`),
    ...Object.values(LANDING_PAGES).map((p) => `- [${p.name}](${SITE}/services/${p.slug})`),
    "",
    "## Cities",
    ...Object.values(CITIES).filter((c) => c.localReady && liveCities.has(c.slug)).flatMap((c) => [
      `- [Move-in cleaning in ${c.name}](${SITE}/locations/${c.slug}/move-in-cleaning)`,
      `- [Deep cleaning in ${c.name}](${SITE}/locations/${c.slug}/deep-cleaning)`,
    ]),
    `- [All service areas](${SITE}/locations)`,
    "",
    "## Guides",
    ...GUIDES.map((g) => `- [${g.title}](${SITE}/guides/${g.slug})`),
    "",
    "## Trust",
    `- [Guarantee](${SITE}/guarantee)`,
    `- [Reviews](${SITE}/reviews)`,
    `- [Recent jobs with photos](${SITE}/projects)`,
    `- [About Alicia](${SITE}/about)`,
    "",
  ]
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
