/** @type {import('next-sitemap').IConfig} */
const siteUrl =
  process.env.NEXT_PUBLIC_COMPANY_WEBSITE ?? "https://playacleaning.com"

const config = {
  siteUrl,
  generateRobotsTxt: true,
  // City and job pages change every day, so they live in /sitemap-places.xml,
  // which is built from the CMS on request (app/sitemap-places.xml/route.ts).
  // This build-time sitemap lists it and covers the other pages.
  robotsTxtOptions: {
    additionalSitemaps: [`${siteUrl.replace(/\/$/, "")}/sitemap-places.xml`],
  },
  exclude: [
    "/admin/*",
    "/secret-page",
    "/booking/*",
    "/styleguide",
    "/lp/**",
    "/offers",
    // after-booking page and app icons are not pages for Google
    "/thank-you",
    "/manifest.json",
    "/apple-icon.png",
    "/icon*",
    // in /sitemap-places.xml
    "/locations",
    "/locations/*",
    "/projects",
    "/projects/*",
    "/sitemap-places.xml",
    // a text file for AI crawlers, not a page (2026-12-17)
    "/llms.txt",
  ],
  // /jobs reads cookies (A/B test), so it is dynamic and next-sitemap skipped it (2026-12-17)
  additionalPaths: async (config) => [await config.transform(config, "/jobs")],
}

export default config
