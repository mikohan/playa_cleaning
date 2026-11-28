/**
 * /sitemap-places.xml: city pages, city service pages and job pages.
 *
 * Built from the CMS on request (1-hour cache), so a new job shows up here
 * the day it is published and a city with no jobs drops out, with no deploy.
 * next-sitemap lists this file in sitemap.xml and robots.txt and leaves these
 * URLs out of its own build-time sitemap.
 */
import { CITIES, CITY_SERVICES } from "@/app/data/city-pages"
import { getLiveLocations } from "@/lib/get-locations"
import { getAllProjects, projectPath, SITE_URL } from "@/lib/projects"

export const revalidate = 3600

function entry(path: string, lastmod?: string | null) {
  const date = lastmod ? `<lastmod>${new Date(lastmod).toISOString()}</lastmod>` : ""
  return `<url><loc>${SITE_URL}${path}</loc>${date}</url>`
}

export async function GET() {
  const [cities, projects] = await Promise.all([
    getLiveLocations({
      "fields[0]": "city_name",
      "fields[1]": "slug",
      "fields[2]": "updatedAt",
    }),
    getAllProjects(),
  ])

  const urls = [
    entry("/locations"),
    entry("/projects", projects[0]?.publishedAt),
    ...cities.flatMap((c) => [
      entry(`/locations/${c.slug}`, c.updatedAt),
      ...(CITIES[c.slug]?.localReady
        ? CITY_SERVICES.map((s) => entry(`/locations/${c.slug}/${s}`))
        : []),
    ]),
    ...projects.map((p) => entry(projectPath(p), p.publishedAt)),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  })
}
