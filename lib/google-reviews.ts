// Rating and number of reviews from Playa Cleaning's Google Business Profile.
// THE one place the site gets these numbers from (2026-12-17, same setup as the other site):
//   - server code calls getGoogleReviews();
//   - browser components call useGoogleReviews() (components/common/GoogleReviewsProvider),
//     which is filled from getGoogleReviews() once, in app/layout.tsx.
// Google is asked once a day (Places API (New), Place Details); the answer is kept in the
// Next.js data cache, so visitors never wait for Google.
// The key lives in the server setting GOOGLE_PLACES_API_KEY and is never sent to the browser.
// If the key is missing or Google does not answer, lib/google-rating.ts is used, so nothing is empty.
import { GOOGLE_RATING } from "@/lib/google-rating"

// Playa Cleaning on Google Maps (cid 805311876569482031)
const PLACE_ID = "ChIJo739B7BhDYARL8NTkOIKLQs"

export type GoogleReviews = {
  ratingValue: string // "4.9"
  reviewCount: string // "39"
  live: boolean // true when the numbers came from Google, false for the fallback
}

export const GOOGLE_REVIEWS_FALLBACK: GoogleReviews = { ...GOOGLE_RATING, live: false }

export async function getGoogleReviews(): Promise<GoogleReviews> {
  const key = process.env.GOOGLE_PLACES_API_KEY
  if (!key) return GOOGLE_REVIEWS_FALLBACK
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount",
      },
      next: { revalidate: 60 * 60 * 24 },
    })
    if (!res.ok) return GOOGLE_REVIEWS_FALLBACK
    const data = (await res.json()) as { rating?: number; userRatingCount?: number }
    if (
      typeof data.rating !== "number" ||
      typeof data.userRatingCount !== "number" ||
      data.userRatingCount < 1
    ) {
      return GOOGLE_REVIEWS_FALLBACK
    }
    return {
      ratingValue: data.rating.toFixed(1),
      reviewCount: String(data.userRatingCount),
      live: true,
    }
  } catch {
    return GOOGLE_REVIEWS_FALLBACK
  }
}
