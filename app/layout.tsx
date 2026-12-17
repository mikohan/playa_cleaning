import { Plus_Jakarta_Sans, Inter } from "next/font/google"
import { GoogleTagManager } from "@next/third-parties/google"
import { MetaTestLink } from "@/components/common/MetaTestLink"
import { UtmCapture } from "@/components/common/UtmCapture"
import type { Metadata } from "next"

import "./globals.css"
import "lenis/dist/lenis.css"

import { cn } from "@/lib/utils"
import { businessNode } from "@/lib/business-schema"
import { getGoogleReviews } from "@/lib/google-reviews"
import { GoogleReviewsProvider } from "@/components/common/GoogleReviewsProvider"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/common/Navbar"
import { Footer } from "@/components/common/Footer"

// Import your helper and types
import { strapiRequest } from "@/lib/strapi"
import { ServiceData, StrapiResponse } from "@/app/types/serviceTypes"
import { getLiveLocations } from "@/lib/get-locations"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

// --- Fonts ---
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

// --- Metadata ---
export const metadata: Metadata = {
  metadataBase: new URL("https://playacleaning.com"),
  title: {
    default: "Playa Cleaning | Professional House Cleaning Los Angeles",
    template: "%s | Playa Cleaning",
  },
  description: "Premium flat-rate house cleaning services in Los Angeles.",
  openGraph: {
    images: "/og-image.jpg",
  },
  appleWebApp: {
    title: "PlayaCleaning",
    statusBarStyle: "default",
    capable: true,
  },
}

const gtmId = process.env.NEXT_PUBLIC_TAG_MANAGER_ID || "GTM-PQNQ5K5R"

/**
 * Optimized fetcher for global navigation data
 */
async function getGlobalData() {
  try {
    // 1. Fetch Services
    const servicesRes = await strapiRequest<StrapiResponse<ServiceData>>(
      "services",
      {
        "fields[0]": "name",
        "fields[1]": "slug",
        "fields[2]": "meta_description",
        "pagination[pageSize]": 20,
      }
    )

    // 2. Cities with at least one published job (lib/get-locations)
    const locations = await getLiveLocations()

    // Flattening logic
    const services =
      (servicesRes?.data?.map((item) => ({
        ...item,
        ...(item.attributes ? item.attributes : {}),
      })) as ServiceData[]) || []

    return { services, locations }
  } catch (error) {
    console.error("Layout Data Fetch Error:", error)
    return { services: [], locations: [] }
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Fetch both datasets once
  const { services, locations } = await getGlobalData()
  // Live Google rating + review count, asked once a day (lib/google-reviews.ts)
  const googleReviews = await getGoogleReviews()
  // The business node is printed on every page; pages refer to it by @id
  const businessJsonLd = { "@context": "https://schema.org", ...businessNode(googleReviews) }

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        jakarta.variable,
        inter.variable,
        "font-sans"
      )}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <GoogleTagManager gtmId={gtmId} />
        <MetaTestLink />
        <UtmCapture />
        <GoogleReviewsProvider value={googleReviews}>
        <ThemeProvider>
          <main>
            {/* Pass both to Navbar for the "Services" and "Locations" dropdowns */}
            <Navbar services={services ?? []} locations={locations ?? []} />
            {children}
            <Footer services={services ?? []} />
            <ToastContainer theme="colored" />
          </main>
        </ThemeProvider>
        </GoogleReviewsProvider>
      </body>
    </html>
  )
}
