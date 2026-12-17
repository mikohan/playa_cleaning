"use client"
import Link from "next/link"
import { ShieldCheck, RotateCcw, Wallet, Star } from "lucide-react"
import { useGoogleReviews } from "@/components/common/GoogleReviewsProvider"

/** The four promises, each linking to the page that proves it */
export function TrustStrip() {
  const GOOGLE_RATING = useGoogleReviews()
  const items = [
    { icon: Wallet, title: "Pay after the cleaning", text: "Nothing to pay up front.", href: "/guarantee" },
    { icon: RotateCcw, title: "Free re-clean", text: "Missed a spot? Tell us within 24 hours.", href: "/guarantee" },
    { icon: ShieldCheck, title: "Insured & bonded", text: "Background-checked cleaning.", href: "/guarantee" },
    {
      icon: Star,
      title: `${GOOGLE_RATING.ratingValue} on Google`,
      text: `${GOOGLE_RATING.reviewCount} reviews from real customers.`,
      href: "/reviews",
    },
  ]
  return (
    <section className="container mx-auto max-w-6xl px-6 py-10">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <Link
            key={it.title}
            href={it.href}
            className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary-blue"
          >
            <it.icon className="mt-0.5 h-6 w-6 shrink-0 text-primary-blue" />
            <span>
              <span className="block font-black">{it.title}</span>
              <span className="text-sm text-muted-foreground">{it.text}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
