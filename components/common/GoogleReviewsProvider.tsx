"use client"
// Hands the Google rating and review count to browser components.
// app/layout.tsx reads the numbers once with getGoogleReviews() (lib/google-reviews.ts)
// and puts them here; a component reads them with useGoogleReviews().
import { createContext, useContext } from "react"
import type { GoogleReviews } from "@/lib/google-reviews"
import { GOOGLE_REVIEWS_FALLBACK } from "@/lib/google-reviews"

const GoogleReviewsContext = createContext<GoogleReviews>(GOOGLE_REVIEWS_FALLBACK)

export function GoogleReviewsProvider({
  value,
  children,
}: {
  value: GoogleReviews
  children: React.ReactNode
}) {
  return <GoogleReviewsContext.Provider value={value}>{children}</GoogleReviewsContext.Provider>
}

export function useGoogleReviews(): GoogleReviews {
  return useContext(GoogleReviewsContext)
}
