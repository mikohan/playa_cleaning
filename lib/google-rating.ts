/** Fallback Google Business Profile rating, used only when Google can't be reached.
 * The site shows live numbers from lib/google-reviews.ts (Places API, once a day).
 * Plain constants so client components can import it too. */
export const GOOGLE_RATING = { ratingValue: "4.9", reviewCount: "39" }
