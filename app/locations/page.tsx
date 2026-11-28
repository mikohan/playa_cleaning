import { LocationRecord } from "@/app/types/locationTypes"
import { Metadata } from "next"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"
import { HeroVideo } from "@/components/cleaning/HeroVideo"
import { LocationGrid } from "@/components/cleaning/LocationGrid"
import { TeamBentoGrid } from "@/components/newCleaning/TeamBentoGrid"
import { ServiceTicker } from "@/components/common/ServiceTicker"
import { getAllServices } from "@/lib/strapi"
import { CallToAction } from "@/components/cleaning/CallToAction"
import { businessRef } from "@/lib/business-schema"
import { getLiveLocations } from "@/lib/get-locations"


// ─────────────────────────────────────────────────────────────
// Data Fetching
// ─────────────────────────────────────────────────────────────

// Only cities with at least one published job (lib/get-locations)
async function getAllLocations(): Promise<LocationRecord[]> {
  return getLiveLocations({
    "fields[0]": "city_name",
    "fields[1]": "slug",
    "fields[2]": "local_hook",
    "fields[3]": "zip_codes",
    "fields[4]": "documentId",
  })
}

// ─────────────────────────────────────────────────────────────
// 1. MAXIMUM SEO METADATA INFUSION
// ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Service Areas | House Cleaning on the LA Westside",
  description:
    "Playa Cleaning does deep cleaning, regular cleaning and move-in cleaning in Playa Vista and about 15 miles around it. See the cities and the real jobs we cleaned there.",
  alternates: { canonical: "https://playacleaning.com/locations" },
  keywords:
    "house cleaning los angeles, deep cleaning westside, move-in cleaning los angeles, playa cleaning service areas",
  other: {
    "geo.region": "US-CA",
    "geo.placename": "Los Angeles",
    "geo.position": "34.0522;-118.2437",
    ICBM: "34.0522, -118.2437",
  },
  openGraph: {
    title: "Our Los Angeles Service Areas | Playa Cleaning",
    description:
      "Deep cleaning, regular cleaning and move-in cleaning in Playa Vista and about 15 miles around it.",
    url: "https://playacleaning.com/locations",
    siteName: "Playa Cleaning",
    images: [
      {
        url: "https://cms.playacleaning.com/uploads/hero_4_8f4caab2a5.webp",
        width: 1200,
        height: 630,
        alt: "Playa Cleaning service areas in Los Angeles",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Los Angeles Service Areas | Playa Cleaning",
    description:
      "Deep cleaning, regular cleaning and move-in cleaning in Playa Vista and about 15 miles around it.",
    images: ["https://cms.playacleaning.com/uploads/hero_4_8f4caab2a5.webp"],
  },
}

// ─────────────────────────────────────────────────────────────
// 2. ERROR-FREE GOOGLE VALIDATED SCHEMA
// ─────────────────────────────────────────────────────────────
function LocationsSchema({ locations }: { locations: LocationRecord[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...businessRef,
        "@type": "HomeAndConstructionBusiness",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          "@id": "https://playacleaning.com/locations/#catalog",
          name: "Playa Cleaning service areas",
          description:
            "Cities where Playa Cleaning has cleaned homes, with photos of real jobs.",
          itemListElement: locations.map((loc, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "WebPage",
              "@id": `https://playacleaning.com/locations/${loc.slug}`,
              url: `https://playacleaning.com/locations/${loc.slug}`,
              name: `House cleaning in ${loc.city_name}`,
              description:
                loc.local_hook ||
                `House cleaning, deep cleaning and move-in cleaning in ${loc.city_name}, CA.`,
            },
          })),
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// ─────────────────────────────────────────────────────────────
// Page Component
// ─────────────────────────────────────────────────────────────

export default async function LocationsListingPage() {
  const locations = await getAllLocations()
  const services = await getAllServices()

  return (
    <>
      <LocationsSchema locations={locations} />
      <div className="min-h-screen bg-background text-foreground selection:bg-primary-blue/20">
        <BreadCrumbsUniversal />

        {/* 1. HERO */}
        <section className="mx-auto max-w-7xl">
          <HeroVideo
            title="House Cleaning Across the LA Westside"
            subtitle="We clean homes in Playa Vista and about 15 miles around it. Pick your city to see real jobs we cleaned there."
            highlightIndex={1}
          />
        </section>

        {/* 2. LOCATIONS GRID MAP */}
        <LocationGrid locations={locations} />

        {/* 3. SOCIAL PROOF SOCIAL MATRIX */}
        <section className="container mx-auto">
          <TeamBentoGrid />
        </section>

        {/* 4. SEO VALUE SECTION REPEATER */}
        <section className="container mx-auto max-w-4xl">
          <ServiceTicker services={services} />
        </section>

        {/* 5. CALL TO ACTION INTERCEPT */}
        <section>
          <CallToAction />
        </section>
      </div>
    </>
  )
}
