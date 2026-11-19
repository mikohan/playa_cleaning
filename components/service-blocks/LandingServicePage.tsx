import Image from "next/image"
import Link from "next/link"
import AliciaImage from "@/public/images/cleaning/ol-2.png"
import { BreadCrumbs } from "@/components/common/BreadCrumbs"
import { ServiceScope } from "@/components/newCleaning/ServiceScope"
import { Testimonials } from "@/components/cleaning/Testimonials"
import { RecentJobs } from "@/components/projects/RecentJobs"
import { CallToAction } from "@/components/cleaning/CallToAction"
import LocationFAQ from "@/components/cleaning/LocationFAQ"
import { CalculatorCTA } from "@/components/newCleaning/CalculatorCTA"
import { getProjectsByService } from "@/lib/projects"
import { BUSINESS_ID, businessRef } from "@/lib/business-schema"
import { fromPrice } from "@/lib/service-pricing"
import { LandingPage } from "@/app/data/service-pages"
import { QuickAnswer } from "./QuickAnswer"
import { PriceFrom } from "./PriceFrom"
import { TrustStrip } from "./TrustStrip"
import { ServiceVideo } from "./ServiceVideo"
import { RelatedLinks } from "./RelatedLinks"
import { faqNode } from "./faq-schema"

const SITE = "https://playacleaning.com"

/** A service page whose content lives in app/data/service-pages.ts */
export async function LandingServicePage({ page }: { page: LandingPage }) {
  const url = `${SITE}/services/${page.slug}`
  const faq = page.faq()
  const jobs = await getProjectsByService(
    page.priceType === "deep" ? "deep-cleaning" : "house-cleaning",
    4
  )

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name,
        serviceType: page.name,
        description: page.answer(),
        url,
        provider: businessRef,
        areaServed: { "@type": "City", name: "Los Angeles" },
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: fromPrice(page.priceType),
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: fromPrice(page.priceType),
            priceCurrency: "USD",
          },
          seller: { "@id": BUSINESS_ID },
        },
      },
      faqNode(`${url}#faq`, faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: page.name, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <section className="container mx-auto px-6 md:px-0">
          <BreadCrumbs serviceName={page.name} />
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 py-10 md:flex-row">
            <div className="md:flex-1">
              <h1 className="text-4xl leading-tight font-black tracking-tight md:text-6xl">
                {page.h1}
              </h1>
              <p className="mt-5 text-xl text-muted-foreground">{page.sub}</p>
              <p className="mt-4 text-lg">
                From <span className="font-black">${fromPrice(page.priceType)}</span> · pay after
                the cleaning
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
            </div>
            <div className="w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl md:flex-1">
              <Image
                src={AliciaImage}
                alt="Alicia, owner of Playa Cleaning"
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <QuickAnswer title="Quick answer" text={page.answer()} />
        <TrustStrip />
        <PriceFrom type={page.priceType} />
        <ServiceScope serviceSlug={page.scopeSlug} />

        <section className="container mx-auto max-w-4xl px-6 py-12">
          {page.sections.map((s) => (
            <div key={s.h2} className="mb-10">
              <h2 className="mb-4 text-3xl font-black">{s.h2}</h2>
              {s.paragraphs.map((fn, i) => (
                <p key={i} className="mb-4 text-lg leading-relaxed text-foreground/80">
                  {fn()}
                </p>
              ))}
              {s.list && (
                <ul className="mt-2 list-disc space-y-2 pl-6 text-lg text-foreground/80">
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        <ServiceVideo
          title="See how I clean"
          text="I'm Alicia, the owner of Playa Cleaning. I clean every home myself, with professional supplies and a HEPA vacuum, and I take my time on the details most cleaners skip."
        />
        <Testimonials />
        <RecentJobs
          projects={jobs}
          title="Recent jobs"
          intro="Photos from real visits around Playa Vista and the Westside."
          allJobsText="See all recent jobs"
        />
        <CallToAction defaultService={page.cta} />
        <LocationFAQ serviceName={page.name} items={faq} />
        <RelatedLinks title="Related services" links={page.related} />
        <CalculatorCTA />
      </main>
    </>
  )
}
