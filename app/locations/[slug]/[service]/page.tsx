import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"
import { ServiceScope } from "@/components/newCleaning/ServiceScope"
import { Testimonials } from "@/components/cleaning/Testimonials"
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
import { getProjects, getProjectsByLocation } from "@/lib/projects"
import { strapiRequest } from "@/lib/strapi"
import { BUSINESS_ID, businessRef } from "@/lib/business-schema"
import { fromPrice } from "@/lib/service-pricing"
import { DEPOSIT_AMOUNT } from "@/lib/booking"
import { HOME_TYPES } from "@/app/data/pricing"
import { LocationDataResponse } from "@/app/types/locationTypes"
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

export const dynamicParams = false

export function generateStaticParams() {
  return cityServiceParams()
}

function resolve(slug: string, service: string) {
  const city = CITIES[slug]
  if (!city || !(CITY_SERVICES as readonly string[]).includes(service)) return null
  return { city, svc: SERVICE_INFO[service as CityService], service: service as CityService }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, service } = await params
  const r = resolve(slug, service)
  if (!r) return {}
  const { city, svc } = r
  const url = `${SITE}/locations/${slug}/${service}`
  const title = `${svc.label} in ${city.name}, CA | Playa Cleaning`
  const description =
    service === "move-in-cleaning"
      ? `Move-in cleaning in ${city.name} before your things arrive: oven, fridge, behind appliances, baseboards, bathrooms, floors. From $${fromPrice("move")}, pay after.`
      : `Deep cleaning in ${city.name}: baseboards by hand, kitchen degreased, inside oven and fridge, tile and grout. From $${fromPrice("deep")}, pay after the cleaning.`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    // Hidden from Google until the page has real local material (see CityInfo.localReady)
    robots: city.localReady ? undefined : { index: false, follow: true },
    openGraph: { title, description, url, siteName: "Playa Cleaning", images: [{ url: `${SITE}/og-image.jpg` }], locale: "en_US", type: "website" },
  }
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
  const r = resolve(slug, service)
  if (!r) notFound()
  const { city, svc } = r
  const url = `${SITE}/locations/${slug}/${service}`
  const isMoveIn = service === "move-in-cleaning"
  const from = fromPrice(svc.type)
  const houseExtra = Math.round((HOME_TYPES.house.multiplier - 1) * 100)

  const [coords, localJobs] = await Promise.all([
    getCoordinates(slug),
    getProjectsByLocation(slug, 4),
  ])
  const jobs = localJobs.length ? localJobs : await getProjects(4)

  const answer = isMoveIn
    ? `Move-in cleaning in ${city.name} gets an empty home ready before your things arrive: inside the oven and fridge, behind and under the fridge and stove, cabinet fronts, baseboards by hand, bathrooms and every floor. It starts at $${from} for a 1-bedroom apartment, houses are ${houseExtra}% more, and you pay after the cleaning.`
    : `A deep clean in ${city.name} is a top-to-bottom reset: baseboards and door frames by hand, the kitchen degreased with the oven and fridge cleaned inside, tile and grout scrubbed, and dust off every vent and fixture. It starts at $${from} for a 1-bedroom apartment, houses are ${houseExtra}% more, and you pay after the cleaning.`

  const faq = [
    {
      question: `How much does ${svc.label.toLowerCase()} cost in ${city.name}?`,
      answer: `From $${from} for a 1-bedroom apartment. The price depends on bedrooms and bathrooms, and houses cost ${houseExtra}% more. The calculator shows your exact price before you book.`,
    },
    isMoveIn
      ? {
          question: "When should I book a move-in clean?",
          answer:
            "Between getting the keys and the movers arriving. An empty home is the easiest to clean well, and every cabinet and floor is open.",
        }
      : {
          question: "Should my first visit be a deep clean?",
          answer:
            "If your home hasn't had a professional clean in a month or two, yes. After one deep clean, regular visits keep it easy.",
        },
    city.localFaq,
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
      .filter((n) => CITIES[n])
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

        <section className="container mx-auto max-w-4xl px-6 py-10">
          <h2 className="mb-4 text-3xl font-black">
            {isMoveIn ? `Moving into a ${city.name} home` : `Deep cleaning ${city.name} homes`}
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-foreground/80">
            {isMoveIn ? city.moveIn : city.deep}
          </p>
          <p className="text-lg leading-relaxed text-foreground/80">
            {isMoveIn
              ? "I clean the home the way I'd want my own before moving in: every surface you'll touch, inside the appliances you'll use, and the floors before furniture covers them. Moving out of your old place too? I do move-out cleaning with the same list."
              : "I'm Alicia, and I clean every home myself with professional supplies and a HEPA vacuum. I take my time on the details most cleaners skip, so the home feels clean for weeks."}
          </p>
        </section>

        <PriceFrom type={svc.type} heading={`${svc.label} prices in ${city.name}`} />
        <ServiceScope serviceSlug={service === "move-in-cleaning" ? "move-in-cleaning" : "deep-cleaning"} />
        <RecentJobs
          projects={jobs}
          title={localJobs.length ? `Recent jobs in ${city.name}` : "Recent jobs nearby"}
          intro="Photos from real visits, posted by Alicia after each job."
          allJobsText="See all recent jobs"
        />
        <ServiceVideo
          title="See how I clean"
          text="A short look at how I work: slow, careful and every corner. This is the same care your home gets."
        />
        <Testimonials />
        <CallToAction defaultService={svc.cta} />
        <LocationFAQ cityName={city.name} serviceName={svc.label} items={faq} />
        <RelatedLinks title="Related" links={related} />
        <CalculatorCTA />
      </main>
    </>
  )
}
