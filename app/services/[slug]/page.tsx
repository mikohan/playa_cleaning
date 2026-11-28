import { notFound, permanentRedirect } from "next/navigation"
import { Metadata } from "next"
import { BreadCrumbs } from "@/components/common/BreadCrumbs"
import AliciaImage from "@/public/images/cleaning/ol-2.png" // Updated internal file reference handling mentally to track context
import { CarpetCallToAction } from "@/components/cleaning/CarpetCallToAction"
import { CallToAction } from "@/components/cleaning/CallToAction"
import HeroMeColor from "@/public/images/cleaning/hero-me-color.png"
import { CalculatorCTA } from "@/components/newCleaning/CalculatorCTA"
import {
  getServiceBySlug,
  getAllServiceSlugs,
  getAllServices,
} from "@/lib/strapi"
import { RichTextRenderer } from "@/components/common/RichTextRenderer"
import { ServiceTicker } from "@/components/common/ServiceTicker"
import { HeroServiceImage } from "@/components/cleaning/HeroServiceImage"
import { WaveDivider } from "@/components/common/WaveDivider"
import { Testimonials } from "@/components/cleaning/Testimonials"
import { ServiceScope } from "@/components/newCleaning/ServiceScope"
import LocationFAQ from "@/components/cleaning/LocationFAQ"
import { WhyMeVideo } from "@/components/cleaning/WhyMeVideo"
import { getProjectsByService } from "@/lib/projects"
import { RecentJobs } from "@/components/projects/RecentJobs"
import { BUSINESS_ID, businessRef } from "@/lib/business-schema"
import { LANDING_PAGES, SERVICE_EXTRAS, landingSlugs } from "@/app/data/service-pages"
import { LandingServicePage } from "@/components/service-blocks/LandingServicePage"
import { QuickAnswer } from "@/components/service-blocks/QuickAnswer"
import { PriceFrom } from "@/components/service-blocks/PriceFrom"
import { TrustStrip } from "@/components/service-blocks/TrustStrip"
import { ServiceVideo } from "@/components/service-blocks/ServiceVideo"
import { RelatedLinks } from "@/components/service-blocks/RelatedLinks"
import { faqNode } from "@/components/service-blocks/faq-schema"
import { fromPrice } from "@/lib/service-pricing"

interface Props {
  params: Promise<{ slug: string }>
}

const STRAPI_URL = process.env.STRAPI_URL || "https://cms.playacleaning.com"

// ─────────────────────────────────────────────────────────────
// Dynamic Metadata Infusion
// ─────────────────────────────────────────────────────────────
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  // Size and situation pages: content lives in app/data/service-pages.ts
  const landing = LANDING_PAGES[slug]
  if (landing) {
    const url = `https://playacleaning.com/services/${slug}`
    const description = landing.metaDescription()
    return {
      title: { absolute: landing.metaTitle },
      description,
      alternates: { canonical: url },
      openGraph: {
        title: landing.metaTitle,
        description,
        url,
        siteName: "Playa Cleaning",
        images: [{ url: "https://playacleaning.com/og-image.jpg" }],
        locale: "en_US",
        type: "website",
      },
    }
  }

  const service = await getServiceBySlug(slug)

  if (!service) return { title: "Service Not Found" }

  const url = `https://playacleaning.com/services/${slug}`
  const title =
    service.meta_title || `${service.name} | Playa Cleaning Los Angeles`
  const description =
    service.meta_description ||
    `${service.name} in Playa Vista and the LA Westside by Playa Cleaning. See the price in the calculator and pay after the cleaning.`

  return {
    title,
    description,
    alternates: { canonical: url },
    keywords: `${service.name} los angeles, professional ${service.name}, specialized deep cleaning, best ${service.name} near me`,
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
        "max-image-preview": "large",
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Playa Cleaning",
      images: [
        {
          url: service.photo?.url
            ? `${STRAPI_URL}${service.photo.url}`
            : "https://playacleaning.com/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${service.name} Services in Los Angeles`,
        },
      ],
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        service.photo?.url
          ? `${STRAPI_URL}${service.photo.url}`
          : "https://playacleaning.com/og-image.jpg",
      ],
    },
  }
}

export async function generateStaticParams() {
  const slugs = await getAllServiceSlugs()
  return [...slugs, ...landingSlugs()].map((slug) => ({ slug }))
}

// ─────────────────────────────────────────────────────────────
// Page Component Execution
// ─────────────────────────────────────────────────────────────
export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const landing = LANDING_PAGES[slug]
  if (landing) return <LandingServicePage page={landing} />

  const service = await getServiceBySlug(slug)
  const services = await getAllServices()
  const extra = SERVICE_EXTRAS[slug]
  const recentJobs = await getProjectsByService(slug, 4)

  if (!service) permanentRedirect("/services")

  const ownerName = process.env.NEXT_PUBLIC_COMPANY_OWNER || "Alicia"
  const isCarpetService = slug.includes("carpet") || slug.includes("upholstery")
  // Pre-select the matching service in the quote form
  const ctaService = slug.includes("construction")
    ? "post"
    : slug.includes("deep")
      ? "deep"
      : slug.includes("move")
        ? "move"
        : "standard"

  let heroImage = isCarpetService ? HeroMeColor.src : AliciaImage.src
  if (service.photo?.url) {
    heroImage = `${STRAPI_URL}${service.photo.url}`
  }

  // Dynamic assignment aligned directly with your configuration constants
  const professionalName = `${ownerName} V.`

  // ─────────────────────────────────────────────────────────────
  // Error-Free Nested Google-Validated Local Schema
  // ─────────────────────────────────────────────────────────────
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...businessRef,
        "@type": "HomeAndConstructionBusiness",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          "@id": `https://playacleaning.com/services/${slug}/#catalog`,
          name: service.name,
          description:
            service.meta_description ||
            `${service.name} in Playa Vista and the LA Westside.`,
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: service.name,
                description: service.meta_description,
                url: `https://playacleaning.com/services/${slug}`,
                areaServed: {
                  "@type": "City",
                  name: "Los Angeles",
                },
                provider: {
                  "@id": BUSINESS_ID,
                },
              },
              ...(extra?.priceType
                ? {
                    priceCurrency: "USD",
                    price: fromPrice(extra.priceType),
                    priceSpecification: {
                      "@type": "PriceSpecification",
                      minPrice: fromPrice(extra.priceType),
                      priceCurrency: "USD",
                    },
                  }
                : {}),
            },
          ],
        },
      },
      ...(service.faq_service?.length
        ? [faqNode(`https://playacleaning.com/services/${slug}/#faq`, service.faq_service)]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `https://playacleaning.com/services/${slug}/#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: `https://playacleaning.com/services/${slug}`,
          },
        ],
      },
    ],
  }

  // The room-by-room list fits every home-cleaning service
  const showIncludes = !/carpet|upholstery|commercial|post-construction/.test(slug)

  const video_url = service.video?.url
    ? `${STRAPI_URL}${service.video.url}`
    : null
  const buttonText = service.button_text || "Get My Free Quote"

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <section className="container mx-auto px-8 md:px-0">
          <BreadCrumbs serviceName={service.name} />
          <div className="container mx-auto">
            <HeroServiceImage
              heroImage={heroImage}
              professionalName={professionalName}
              service={service}
              buttonText={buttonText}
              quoteService={ctaService}
            />
          </div>
        </section>

        {extra && <QuickAnswer title="Quick answer" text={extra.answer()} />}
        <TrustStrip />

        <section className="flex h-24 items-center md:h-48">
          <ServiceTicker services={services} />
        </section>

        {extra?.priceType && <PriceFrom type={extra.priceType} />}

        {showIncludes && <ServiceScope serviceSlug={slug} />}

        {video_url ? (
          <section>
            <WhyMeVideo video={video_url} />
          </section>
        ) : (
          !isCarpetService && (
            <ServiceVideo
              title="See how I clean"
              text="I'm Alicia, the owner of Playa Cleaning. I clean every home myself, with professional supplies and a HEPA vacuum, and I take my time on the details most cleaners skip."
            />
          )
        )}

        <Testimonials />

        <RecentJobs
          projects={recentJobs}
          title={`Recent ${service.name.replace(/\s+service$/i, "")} Jobs`}
          intro={`Photos from real ${service.name.replace(/\s+service$/i, "").toLowerCase()} visits around Playa Vista.`}
          allJobsText="See all recent jobs"
        />

        {isCarpetService ? (
          <CarpetCallToAction />
        ) : (
          <CallToAction defaultService={ctaService} />
        )}

        {/* --- Rich Text Section (SEO Context Injection) --- */}
        <section className="relative py-20">
          <div className="absolute top-0 left-0 -z-10 h-[30%] w-full bg-linear-180 from-top-blur/50 to-background"></div>
          <WaveDivider position="top" fill="var(--color-background)" />
          <div className="container mx-auto">
            <div className="mx-auto max-w-4xl px-8 md:px-0">
              <h2 className="mb-10 text-3xl font-black">Detailed Overview</h2>
              <RichTextRenderer content={service.seo_text_rich} />
            </div>
          </div>
        </section>

        {/* Removed LocationTicker module to stay structurally bulletproof against automatic HEDI algorithmic policy sweeps */}

        {service.faq_service && service.faq_service.length > 0 && (
          <LocationFAQ serviceName={service.name} items={service.faq_service} />
        )}

        {extra && <RelatedLinks title="Related services" links={extra.related} />}

        <CalculatorCTA />
      </main>
    </>
  )
}
