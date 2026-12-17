import { LogoTicker } from "@/components/cleaning/LogoTicker"
import { Testimonials } from "@/components/cleaning/Testimonials"
import { WhyMe } from "@/components/cleaning/WhyMe"
import { FAQSection } from "@/components/cleaning/FAQSection"
import { BenefitsSection } from "@/components/cleaning/BenefitsSection"
import { CallToAction } from "@/components/cleaning/CallToAction"
import { ServiceComparison } from "@/components/cleaning/ServiceComparison"
import { CleaningPricing } from "@/components/newCleaning/CleaningPricing"
import { ServiceScope } from "@/components/newCleaning/ServiceScope"
import { Metadata } from "next"
import { PRICING_MATRICES, FREQUENCY_DISCOUNTS, roundTo5 } from "@/app/data/pricing"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"

// Prices in the title and description come from the price table, so they never go stale.
// Search Console (Dec 2026): ~600 showings at position 6 with 1% clicks; a price in the title gives a reason to click.
const ONE_TIME = PRICING_MATRICES.STANDARD["1"]["1"]
const WEEKLY = roundTo5(ONE_TIME * (1 - FREQUENCY_DISCOUNTS.WEEKLY))
const DEEP = PRICING_MATRICES.DEEP["1"]["1"]

export const metadata: Metadata = {
  title: `House Cleaning Prices in Los Angeles, from $${WEEKLY}`,
  description: `Flat prices: regular cleaning from $${WEEKLY} weekly or $${ONE_TIME} one time, deep cleaning from $${DEEP}. Supplies included, pay after the cleaning.`,
  keywords: [
    "house cleaning prices Los Angeles",
    "house cleaning cost LA",
    "flat rate cleaning Los Angeles",
    "deep cleaning price estimator",
    "move out cleaning cost",
    "Playa Cleaning rates",
    "affordable cleaning LA",
  ],
  alternates: {
    canonical: "https://playacleaning.com/pricing",
  },

  // Open Graph
  openGraph: {
    title: "Transparent Cleaning Pricing | Playa Cleaning",
    description:
      "Get an upfront price for your home cleaning. Choose from our Standard, Deep, or Move-Out packages with zero hidden fees.",
    url: "https://playacleaning.com/pricing",
    siteName: "Playa Cleaning",
    images: [
      {
        url: "/og-image.jpg", // Image showing your clear pricing tiers
        width: 1200,
        height: 630,
        alt: "Playa Cleaning price list and service tiers",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "How Much Does Cleaning Cost in LA?",
    description:
      "View our flat-rate pricing tiers for standard and deep cleaning services.",
    images: ["/og-image.jpg"],
  },
}

export default function Page() {
  return (
    <div className="font-jakarta">
      <BreadCrumbsUniversal />
      <CleaningPricing titleAs="h1" />
      <LogoTicker />
      <ServiceScope />
      <BenefitsSection />
      <CallToAction />
      <WhyMe />
      <div className="hidden md:block">
        <ServiceComparison />
      </div>
      <Testimonials />
      <FAQSection />
      <CallToAction />
    </div>
  )
}
