import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"
import { ReviewPicks } from "@/components/service-blocks/ReviewPicks"
import { RecentJobs } from "@/components/projects/RecentJobs"
import { CallToAction } from "@/components/cleaning/CallToAction"
import LocationFAQ from "@/components/cleaning/LocationFAQ"
import { CalculatorCTA } from "@/components/newCleaning/CalculatorCTA"
import { QuickAnswer } from "@/components/service-blocks/QuickAnswer"
import { PriceFrom } from "@/components/service-blocks/PriceFrom"
import { TrustStrip } from "@/components/service-blocks/TrustStrip"
import { ServiceVideo } from "@/components/service-blocks/ServiceVideo"
import { RelatedLinks } from "@/components/service-blocks/RelatedLinks"
import { faqNode } from "@/components/service-blocks/faq-schema"
import { getProjects, getProjectsByLocation, getProjectsByService } from "@/lib/projects"
import type { Project } from "@/app/types/projectTypes"
import { strapiRequest } from "@/lib/strapi"
import { BUSINESS_ID, businessRef } from "@/lib/business-schema"
import { fromPrice } from "@/lib/service-pricing"
import { DEPOSIT_AMOUNT } from "@/lib/booking"
import { HOME_TYPES } from "@/app/data/pricing"
import { LocationDataResponse } from "@/app/types/locationTypes"
import { getJobCountsByCity } from "@/lib/get-locations"
import {
  CITIES,
  CITY_SERVICES,
  CityService,
  cityServiceParams,
} from "@/app/data/city-pages"

interface Props {
  params: Promise<{ slug: string; service: string }>
}

const SITE = "https://playacleaning.com"

const SERVICE_INFO: Record<
  CityService,
  { label: string; type: "deep" | "move"; cta: "deep" | "move"; servicePage: string }
> = {
  "deep-cleaning": { label: "Deep Cleaning", type: "deep", cta: "deep", servicePage: "/services/deep-cleaning" },
  "move-in-cleaning": { label: "Move-In Cleaning", type: "move", cta: "move", servicePage: "/services/move-in-cleaning" },
}

// A city's service pages exist only while the city has a published job
// (lib/get-locations). Pages for other cities are built on first visit, so a
// city comes back by itself when its first job is published.
export const dynamicParams = true

export async function generateStaticParams() {
  try {
    const counts = await getJobCountsByCity()
    return cityServiceParams().filter((p) => counts.has(p.slug))
  } catch {
    return []
  }
}

async function resolve(slug: string, service: string) {
  const city = CITIES[slug]
  if (!city || !(CITY_SERVICES as readonly string[]).includes(service)) return null
  const counts = await getJobCountsByCity()
  if (!counts.has(slug)) return null
  return {
    city,
    svc: SERVICE_INFO[service as CityService],
    service: service as CityService,
    liveCities: counts,
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, service } = await params
  const r = await resolve(slug, service)
  if (!r) return {}
  const { city, svc } = r
  const url = `${SITE}/locations/${slug}/${service}`
  const title = `${svc.label} in ${city.name}, CA | Playa Cleaning`
  const copy = service === "move-in-cleaning" ? city.moveIn : city.deep
  // Google cuts descriptions near 160 characters: use only the lead's first sentence when the whole is too long (2026-12-17).
  const tail = ` From $${fromPrice(svc.type)}, pay after the cleaning.`
  const lead = (copy.lead + tail).length > 160 ? copy.lead.split(/(?<=\.)\s/)[0] : copy.lead
  const description = `${lead}${tail}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    // Hidden from Google until the page has real local material (see CityInfo.localReady)
    robots: city.localReady ? undefined : { index: false, follow: true },
    openGraph: { title, description, url, siteName: "Playa Cleaning", images: [{ url: `${SITE}/og-image.jpg` }], locale: "en_US", type: "website" },
  }
}

/** This city's jobs first, then the nearest cities, then the same service. */
async function getCityJobs(slug: string, nearby: string[], serviceSlug: string) {
  const want = 6
  const seen = new Set<string>()
  const jobs: Project[] = []
  const add = (list: Project[]) => {
    for (const p of list)
      if (jobs.length < want && !seen.has(p.slug)) {
        seen.add(p.slug)
        jobs.push(p)
      }
  }
  const local = await getProjectsByLocation(slug, want)
  add(local)
  for (const n of nearby) if (jobs.length < want) add(await getProjectsByLocation(n, want))
  if (jobs.length < want) add(await getProjectsByService(serviceSlug, want))
  if (jobs.length < want) add(await getProjects(want))
  return { jobs, localCount: local.length }
}

async function getCoordinates(slug: string) {
  try {
    const res = await strapiRequest<LocationDataResponse>("locations", {
      "filters[slug][$eq]": slug,
      "fields[0]": "slug",
      "fields[1]": "coordinates",
    })
    return res.data?.[0]?.coordinates || null
  } catch {
    return null
  }
}

export default async function CityServicePage({ params }: Props) {
  const { slug, service } = await params
  const r = await resolve(slug, service)
  if (!r) notFound()
  const { city, svc, liveCities } = r
  const url = `${SITE}/locations/${slug}/${service}`
  const isMoveIn = service === "move-in-cleaning"
  const from = fromPrice(svc.type)
  const houseExtra = Math.round((HOME_TYPES.house.multiplier - 1) * 100)

  const copy = isMoveIn ? city.moveIn : city.deep
  const [coords, { jobs, localCount }] = await Promise.all([
    getCoordinates(slug),
    getCityJobs(slug, city.nearby, isMoveIn ? "move-in-cleaning" : "deep-cleaning"),
  ])
  const jobsTitle =
    localCount === 0
      ? `Recent jobs near ${city.name}`
      : localCount < jobs.length
        ? `Recent jobs in and near ${city.name}`
        : `Recent jobs in ${city.name}`

  const answer = `${copy.lead} ${svc.label} starts at $${from} for a 1-bedroom apartment, houses are ${houseExtra}% more, and you pay after the cleaning.`

  const faq = [
    {
      question: `How much does ${svc.label.toLowerCase()} cost in ${city.name}?`,
      answer: `From $${from} for a 1-bedroom apartment. The price depends on bedrooms and bathrooms, and houses cost ${houseExtra}% more. The calculator shows your exact price before you book.`,
    },
    ...copy.faq,
    {
      question: "When do I pay?",
      answer: `After the cleaning. You can also leave a $${DEPOSIT_AMOUNT} deposit or pay in full when you book.`,
    },
  ]

  const otherService = isMoveIn ? "deep-cleaning" : "move-in-cleaning"
  const related = [
    { href: `/locations/${slug}/${otherService}`, label: `${SERVICE_INFO[otherService].label} in ${city.name}` },
    { href: `/locations/${slug}`, label: `All cleaning in ${city.name}` },
    { href: svc.servicePage, label: svc.label },
    ...(isMoveIn ? [{ href: "/services/move-out-cleaning", label: "Move-out cleaning" }] : []),
    ...city.nearby
      .filter((n) => CITIES[n] && liveCities.has(n))
      .map((n) => ({ href: `/locations/${n}/${service}`, label: `${svc.label} in ${CITIES[n].name}` })),
  ]

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${svc.label} in ${city.name}`,
        serviceType: svc.label,
        description: answer,
        url,
        provider: businessRef,
        areaServed: {
          "@type": "City",
          name: `${city.name}, CA`,
          ...(coords
            ? { geo: { "@type": "GeoCoordinates", latitude: coords.lat, longitude: coords.lng } }
            : {}),
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: from,
          priceSpecification: { "@type": "PriceSpecification", minPrice: from, priceCurrency: "USD" },
          seller: { "@id": BUSINESS_ID },
        },
      },
      faqNode(`${url}#faq`, faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE}/locations` },
          { "@type": "ListItem", position: 3, name: city.name, item: `${SITE}/locations/${slug}` },
          { "@type": "ListItem", position: 4, name: svc.label, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <BreadCrumbsUniversal />
        <section className="container mx-auto max-w-5xl px-6 pt-10 pb-4">
          <p className="text-xs font-black tracking-[0.2em] text-primary-blue uppercase">
            {city.name}, CA {city.zips}
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-black tracking-tight md:text-6xl">
            {svc.label} in {city.name}
          </h1>
          <p className="mt-5 max-w-3xl text-xl text-muted-foreground">{city.homes}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Areas I cover: {city.neighborhoods.join(", ")}
          </p>
          <p className="mt-4 text-lg">
            From <span className="font-black">${from}</span> · pay after the cleaning
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/cleaning-calculator"
              className="rounded-xl bg-primary-blue px-8 py-4 text-center font-bold text-white shadow-lg transition hover:opacity-90"
            >
              Get my price
            </Link>
            <Link
              href="#prices"
              className="rounded-xl border border-border px-8 py-4 text-center font-bold transition hover:border-primary-blue"
            >
              See prices by size
            </Link>
          </div>
        </section>

        <QuickAnswer title="Quick answer" text={answer} />
        <TrustStrip />

        {copy.sections.map((sec) => (
          <section key={sec.h2} className="container mx-auto max-w-4xl px-6 py-8">
            <h2 className="mb-4 text-3xl font-black">{sec.h2}</h2>
            {sec.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="mb-4 text-lg leading-relaxed text-foreground/80">
                {p}
              </p>
            ))}
          </section>
        ))}

        <PriceFrom type={svc.type} heading={`${svc.label} prices in ${city.name}`} />
        <p className="container mx-auto max-w-4xl px-6 pb-4 text-lg">
          <Link href={svc.servicePage} className="font-bold text-primary-blue hover:underline">
            See the full list of what {svc.label.toLowerCase()} includes →
          </Link>
        </p>
        <RecentJobs
          projects={jobs}
          title={jobsTitle}
          intro="Photos from real visits, posted by Alicia after each job."
          allJobsText="See all recent jobs"
        />
        <ServiceVideo
          title="See how I clean"
          text="A short look at how I work: slow, careful and every corner. This is the same care your home gets."
        />
        <ReviewPicks title="What clients say" names={copy.reviews} />
        <CallToAction defaultService={svc.cta} />
        <LocationFAQ cityName={city.name} serviceName={svc.label} items={faq} />
        <RelatedLinks title="Related" links={related} />
        <CalculatorCTA />
      </main>
    </>
  )
}
