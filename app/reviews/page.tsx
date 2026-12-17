import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"
import { CalculatorCTA } from "@/components/newCleaning/CalculatorCTA"
import { testimonials } from "@/app/data/data"
import { getGoogleReviews } from "@/lib/google-reviews"

const URL = "https://playacleaning.com/reviews"

export async function generateMetadata(): Promise<Metadata> {
  const GOOGLE_RATING = await getGoogleReviews()
  return {
  title: `Playa Cleaning Reviews: ${GOOGLE_RATING.ratingValue} on Google`,
  description: `Read what customers say about Playa Cleaning: rated ${GOOGLE_RATING.ratingValue} from ${GOOGLE_RATING.reviewCount} Google reviews. Real reviews from homes on the LA Westside.`,
  alternates: { canonical: URL },
  }
}

// Where the reviews live (the reviews below are copied from Google)
const SOURCES = [
  { label: "Read all reviews on Google", href: "https://www.google.com/maps?cid=805311876569482031" },
  { label: "Yelp", href: "https://www.yelp.com/biz/playa-cleaning-los-angeles-2" },
  { label: "Nextdoor", href: "https://nextdoor.com/pages/playa-cleaning-playa-vista-ca/" },
]

export default async function ReviewsPage() {
  const GOOGLE_RATING = await getGoogleReviews()
  return (
    <main className="pb-10">
      <BreadCrumbsUniversal />
      <section className="container mx-auto max-w-4xl px-6 py-12 text-center">
        <h1 className="text-4xl font-black tracking-tight md:text-6xl">Customer Reviews</h1>
        <div className="mt-6 flex items-center justify-center gap-2 text-2xl font-black">
          {GOOGLE_RATING.ratingValue}
          <span className="flex text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-current" />
            ))}
          </span>
          <span className="text-base font-medium text-muted-foreground">
            {GOOGLE_RATING.reviewCount} reviews on Google
          </span>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {SOURCES.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-border px-4 py-2 text-sm font-bold hover:border-primary-blue hover:text-primary-blue"
            >
              {s.label} ↗
            </a>
          ))}
        </div>
      </section>
      <section className="container mx-auto max-w-5xl columns-1 gap-5 px-6 md:columns-2">
        {testimonials.map((t) => (
          <figure
            key={t.userName}
            className="mb-5 break-inside-avoid rounded-2xl border border-border bg-card p-6"
          >
            <blockquote className="text-foreground/85">“{t.text}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <Image
                src={t.image}
                alt={t.userName}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="font-bold">{t.userName}</span>
              <span className="ml-auto text-xs text-muted-foreground">Google review</span>
            </figcaption>
          </figure>
        ))}
      </section>
      <section className="container mx-auto max-w-3xl px-6 py-12 text-center">
        <p className="text-lg text-foreground/80">
          Every visit comes with a free re-clean if anything was missed.{" "}
          <Link href="/guarantee" className="font-bold text-primary-blue hover:underline">
            See my guarantee
          </Link>
          .
        </p>
      </section>
      <CalculatorCTA />
    </main>
  )
}
