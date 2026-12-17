import { Metadata } from "next"
import { Manrope } from "next/font/google"
import { cookies } from "next/headers"
import { JobsPageClient, type JobPhoto } from "@/components/jobs/JobsPageClient"
import { getProjects, mediaUrl, projectUrl, splitMedia } from "@/lib/projects"
import {
  HEADLINE_COOKIE,
  QUOTE_COOKIE,
  asVariant,
  randomVariant,
} from "@/components/jobs/ab"

// The site font (Plus Jakarta Sans) has no Russian letters, so Russian text fell
// back to a system font. Manrope has Latin and Cyrillic with the same clean look.
const manrope = Manrope({ subsets: ["latin", "cyrillic"], display: "swap" })

const PAGE_URL = "https://playacleaning.com/jobs"
const DATE_POSTED = "2026-11-25"

export const metadata: Metadata = {
  title: "Работа в клининге в Лос-Анджелесе · House Cleaner Job in Los Angeles",
  description:
    "Playa Cleaning ищет напарницу в клининг в Лос-Анджелесе: $1,000 в неделю после обучения, бензин, чаевые и бонусы, оформление W-2. Hiring a house cleaner in LA: $1,000 a week after training, W-2.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Работа в клининге в Лос-Анджелесе · Playa Cleaning",
    description:
      "Оформление W-2, оплата каждую неделю, график на неделю вперёд.",
    url: PAGE_URL,
    siteName: "Playa Cleaning",
    type: "website",
  },
}

/** Google for Jobs listing. Pay: $1,000 a week after training (Vlad, 2026-11-30). */
const jobPosting = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "House Cleaner",
  description:
    "<p>Playa Cleaning is hiring a house cleaner in Los Angeles. Long-term work with regular clients and your schedule set a week ahead.</p><ul><li>Official W-2 employment: injury insurance, paid overtime and sick days</li><li>$1,000 a week after training, paid every week. Training is paid: $740 a week for 2 weeks</li><li>Gas between clients paid, plus tips and bonuses for good reviews</li><li>Training from day one</li></ul><p>What we're looking for: your own car and full-time availability. Cleaning experience is a plus.</p>",
  datePosted: DATE_POSTED,
  employmentType: "FULL_TIME",
  baseSalary: {
    "@type": "MonetaryAmount",
    currency: "USD",
    value: { "@type": "QuantitativeValue", value: 1000, unitText: "WEEK" },
  },
  directApply: true,
  hiringOrganization: {
    "@type": "Organization",
    name: "Playa Cleaning",
    sameAs: "https://playacleaning.com",
    logo: "https://playacleaning.com/logo.png",
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: "13163 Fountain Park Dr",
      addressLocality: "Los Angeles",
      addressRegion: "CA",
      postalCode: "90094",
      addressCountry: "US",
    },
  },
}

async function jobPhotos(): Promise<JobPhoto[]> {
  const projects = await getProjects(12)
  const photos: JobPhoto[] = []
  for (const p of projects) {
    // Finished work only: the job's "after" photo, never a "before" shot
    const img = splitMedia(p.media_gallery).images.find((m) => {
      const alt = m.alternativeText || ""
      return (
        /after|clean|spotless|shin/i.test(alt) &&
        !/before|dirty|grime|dust/i.test(alt)
      )
    })
    if (!img) continue
    photos.push({
      src: mediaUrl(img.url),
      alt: img.alternativeText || p.header,
      href: projectUrl(p),
      city: p.location?.city_name || "Los Angeles",
    })
    if (photos.length === 3) break
  }
  return photos
}

interface Props {
  searchParams: Promise<{ h?: string; q?: string }>
}

export default async function JobsPage({ searchParams }: Props) {
  // A/B/C tests: ?h= / ?q= force a variant (for checking); otherwise the visitor's
  // cookie, otherwise a random pick that the page then saves in the cookie.
  const [sp, jar, photos] = await Promise.all([
    searchParams,
    cookies(),
    jobPhotos(),
  ])
  const headline =
    asVariant(sp.h) ??
    asVariant(jar.get(HEADLINE_COOKIE)?.value) ??
    randomVariant()
  const quote =
    asVariant(sp.q) ??
    asVariant(jar.get(QUOTE_COOKIE)?.value) ??
    randomVariant()
  return (
    <div className={manrope.className}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          ...jobPosting,
          // Hiring is ongoing: valid 30 days ahead of each visit, set per request
          // (Search Console asked for validThrough, 2026-12-17).
          validThrough: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
        }) }}
      />
      <JobsPageClient
        photos={photos}
        headlineVariant={headline}
        quoteVariant={quote}
      />
    </div>
  )
}
