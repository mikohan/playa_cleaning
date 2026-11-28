// lib/get-locations.ts
import { strapiRequest } from "@/lib/strapi"
import { LocationRecord } from "@/app/types/locationTypes"

/**
 * A city page is live only while it has at least one published job.
 *
 * Cities with 0 jobs answer 404 and are left out of every list, link,
 * schema and sitemap. When a job is published in that city, the page comes
 * back by itself (within the 1-hour cache). CMS entries are never deleted.
 *
 * Strapi returns 25 items per page unless asked, so every list here is read
 * page by page.
 *
 * These helpers throw when Strapi can't be reached. A page that throws while
 * it is being refreshed keeps its last good version, so a CMS outage never
 * turns live city pages into 404s.
 */

const PAGE_SIZE = 100

interface Paged<T> {
  data: T[]
  meta?: { pagination?: { pageCount?: number } }
}

async function readAll<T>(
  endpoint: string,
  params: Record<string, string | number | boolean>
): Promise<T[]> {
  const all: T[] = []
  for (let page = 1; ; page++) {
    const res = await strapiRequest<Paged<T>>(endpoint, {
      ...params,
      "pagination[page]": page,
      "pagination[pageSize]": PAGE_SIZE,
    })
    all.push(...(res.data || []))
    const pageCount = res.meta?.pagination?.pageCount ?? 1
    if (page >= pageCount) return all
  }
}

/** Published jobs per city slug. */
export async function getJobCountsByCity(): Promise<Map<string, number>> {
  const jobs = await readAll<{ location?: { slug?: string } | null }>(
    "projects",
    {
      "fields[0]": "slug",
      "populate[location][fields][0]": "slug",
    }
  )
  const counts = new Map<string, number>()
  for (const job of jobs) {
    const slug = job.location?.slug
    if (slug) counts.set(slug, (counts.get(slug) || 0) + 1)
  }
  return counts
}

/** True when the city has at least one published job. */
export async function isLiveCity(slug: string): Promise<boolean> {
  return ((await getJobCountsByCity()).get(slug) || 0) > 0
}

/**
 * Active cities that have at least one published job, A to Z.
 * Pass extra Strapi params to read more fields.
 */
export async function getLiveLocations(
  params: Record<string, string | number | boolean> = {
    "fields[0]": "city_name",
    "fields[1]": "slug",
  }
): Promise<LocationRecord[]> {
  const [locations, counts] = await Promise.all([
    readAll<LocationRecord>("locations", {
      "filters[active][$eq]": "true",
      "sort[0]": "city_name:asc",
      ...params,
    }),
    getJobCountsByCity(),
  ])
  return locations.filter((l) => (counts.get(l.slug) || 0) > 0)
}

/** Live cities for footers and tickers; an empty list if Strapi is down. */
export async function getFooterLocations(): Promise<LocationRecord[]> {
  try {
    return await getLiveLocations()
  } catch (error) {
    console.error("Error fetching footer locations:", error)
    return []
  }
}
