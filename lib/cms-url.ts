/**
 * Full URL for a Strapi media path.
 *
 * Strapi stores uploads as "/uploads/<file>". Left relative, those paths end
 * up in the page data sent to the browser, and Google reads them as
 * playacleaning.com URLs that don't exist (404s in Search Console).
 * Every Strapi response is made absolute where it is fetched (lib/strapi.ts),
 * and this helper is safe to call on a path that is already absolute.
 * No server-only code here, so client components can use it too.
 */
export const CMS_ORIGIN = (
  process.env.NEXT_PUBLIC_STRAPI_URL || "https://cms.playacleaning.com"
).replace(/\/$/, "")

export function cmsUrl(path?: string | null): string {
  if (!path) return ""
  return /^https?:\/\//.test(path) ? path : `${CMS_ORIGIN}${path}`
}

/** Deep copy of a Strapi response with every "/uploads/..." url made absolute. */
export function absolutizeMedia<T>(value: T): T {
  if (Array.isArray(value)) return value.map(absolutizeMedia) as T
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {}
    for (const [key, v] of Object.entries(value)) {
      out[key] =
        key === "url" && typeof v === "string" && v.startsWith("/uploads/")
          ? cmsUrl(v)
          : absolutizeMedia(v)
    }
    return out as T
  }
  return value
}
