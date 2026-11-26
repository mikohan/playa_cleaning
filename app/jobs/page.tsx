import { Metadata } from "next"
import { Manrope } from "next/font/google"
import { JobsPageClient, type JobPhoto } from "@/components/jobs/JobsPageClient"
import { getProjects, mediaUrl, projectUrl, splitMedia } from "@/lib/projects"

// The site font (Plus Jakarta Sans) has no Russian letters, so Russian text fell
// back to a system font. Manrope has Latin and Cyrillic with the same clean look.
const manrope = Manrope({ subsets: ["latin", "cyrillic"], display: "swap" })

const PAGE_URL = "https://playacleaning.com/jobs"
const DATE_POSTED = "2026-11-25"

export const revalidate = 3600

export const metadata: Metadata = {
  title: "Работа в клининге в Лос-Анджелесе · House Cleaner Job in Los Angeles",
  description:
    "Playa Cleaning ищет напарницу в клининг в Лос-Анджелесе: оформление W-2, оплата каждую неделю, график на неделю вперёд. Hiring a house cleaner in LA: W-2, weekly pay.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Работа в клининге в Лос-Анджелесе · Playa Cleaning",
    description: "Оформление W-2, оплата каждую неделю, график на неделю вперёд.",
    url: PAGE_URL,
    siteName: "Playa Cleaning",
    type: "website",
  },
}

/** Google for Jobs listing. No pay figure is published yet, so baseSalary is left out. */
const jobPosting = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "House Cleaner",
  description:
    "<p>Playa Cleaning is hiring a house cleaner in Los Angeles. Long-term work with regular clients and your schedule set a week ahead.</p><ul><li>Official W-2 employment: injury insurance, paid overtime and sick days</li><li>Guaranteed weekly pay</li><li>Training from day one</li></ul><p>What we're looking for: house cleaning experience, your own car, full-time availability.</p>",
  datePosted: DATE_POSTED,
  employmentType: "FULL_TIME",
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
      return /after|clean|spotless|shin/i.test(alt) && !/before|dirty|grime|dust/i.test(alt)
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

export default async function JobsPage() {
  const photos = await jobPhotos()
  return (
    <div className={manrope.className}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting) }}
      />
      <JobsPageClient photos={photos} />
    </div>
  )
}
