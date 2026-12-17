import { Metadata } from "next"
import { BreadCrumbs } from "@/components/common/BreadCrumbs"
import { HeroComponentServices } from "@/components/cleaning/HeroComponentServices"
import { ServiceList } from "@/components/newCleaning/ServicesList"
import { CalculatorCTA } from "@/components/newCleaning/CalculatorCTA"
import { strapiRequest } from "@/lib/strapi"
import { StrapiResponse, ServiceData } from "@/app/types/serviceTypes"
import { LocationTicker } from "@/components/cleaning/LocationTicker"
import { BUSINESS_ID, businessRef } from "@/lib/business-schema"
import { LANDING_PAGES } from "@/app/data/service-pages"
import { RelatedLinks } from "@/components/service-blocks/RelatedLinks"

// ─────────────────────────────────────────────────────────────
// 1. MAXIMUM SEO METADATA INFUSION - SANITIZED FOR POLICY SAFETY
// ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Professional Cleaning Services in Los Angeles",
  description:
    "Deep cleaning, regular cleaning, move-in and move-out cleaning, kitchen detailing and light office cleaning in Playa Vista and the LA Westside. See prices in the calculator.",
  alternates: {
    canonical: "https://playacleaning.com/services",
  },
  keywords:
    "cleaning services los angeles, professional cleaners la, house cleaning service, house cleaning near me, office cleaning company, technical upholstery cleaning, deep cleaning solutions, eco friendly cleaners",
  other: {
    "geo.region": "US-CA",
    "geo.placename": "Los Angeles",
    "geo.position": "34.0522;-118.2437",
    ICBM: "34.0522, -118.2437",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Cleaning Services in LA | Playa Cleaning",
    description:
      "Deep cleaning, regular cleaning and move-in cleaning for homes in Playa Vista and the LA Westside.",
    url: "https://playacleaning.com/services",
    siteName: "Playa Cleaning",
    images: [
      {
        url: "https://cms.playacleaning.com/uploads/hero_4_8f4caab2a5.webp",
        width: 1200,
        height: 630,
        alt: "Playa Cleaning Professional Staff and Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Cleaning Services in Los Angeles",
    description:
      "Deep cleaning, regular cleaning and move-in cleaning for homes in Playa Vista and the LA Westside.",
    images: ["https://cms.playacleaning.com/uploads/hero_4_8f4caab2a5.webp"],
  },
}

// ─────────────────────────────────────────────────────────────
// Page Component
// ─────────────────────────────────────────────────────────────

export default async function ServicesListPage() {
  const response = await strapiRequest<StrapiResponse<ServiceData>>(
    "services",
    { populate: "*" }
  )
  const services: ServiceData[] = response.data.map((item) => ({
    ...item,
    ...(item.attributes ? item.attributes : {}),
  }))

  // ─────────────────────────────────────────────────────────────
  // 2. ERROR-FREE GOOGLE VALIDATED SCHEMA
  // ─────────────────────────────────────────────────────────────
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...businessRef,
        "@type": "HomeAndConstructionBusiness",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          "@id": "https://playacleaning.com/services/#catalog",
          name: "Our Professional Cleaning Services",
          description:
            "Full catalog of high-fidelity residential, maid, commercial, and technical upholstery cleaning options.",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: s.name,
              description:
                s.meta_description ||
                `${s.name} in Playa Vista and the LA Westside.`,
              url: `https://playacleaning.com/services/${s.slug}`,
              provider: {
                "@id": BUSINESS_ID,
              },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://playacleaning.com/services/#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://playacleaning.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: "https://playacleaning.com/services",
          },
        ],
      },
    ],
  }

  return (
    <main className="min-h-screen bg-background pb-20 font-jakarta">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto max-w-7xl px-6 pt-6">
        <BreadCrumbs />
      </div>

      <HeroComponentServices />

      <section className="container mx-auto max-w-6xl px-6">
        <ServiceList services={services} />
      </section>

      <LocationTicker />

      <RelatedLinks
        title="By home size and situation"
        links={Object.values(LANDING_PAGES).map((p) => ({ href: `/services/${p.slug}`, label: p.name }))}
      />

      <CalculatorCTA />
    </main>
  )
}
