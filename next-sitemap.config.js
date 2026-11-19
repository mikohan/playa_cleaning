/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl:
    process.env.NEXT_PUBLIC_COMPANY_WEBSITE ?? "https://playacleaning.com", // Replace with your actual domain
  generateRobotsTxt: true,
  // Optional: Add other settings here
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
    // City + service pages stay out until CityInfo.localReady is true
    // (app/data/city-pages.ts). Remove a city here when you flip it.
    "/locations/playa-vista/*",
    "/locations/santa-monica/*",
    "/locations/culver-city/*",
    "/locations/marina-del-rey/*",
    "/locations/westchester/*",
    "/locations/redondo-beach/*",
  ],
}

export default config
