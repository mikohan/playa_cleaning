/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cms.playacleaning.com",
        port: "",
        pathname: "/uploads/**",
      },
    ],
  },
  // images: {
  //   formats: ["image/avif", "image/webp"],
  // },
  // Enables automatic CSS inlining to fix render-blocking warnings
  experimental: {
    optimizeCss: true,
  },
  // swcMinify is now the default; removing it fixes the 'Unrecognized key' error
  reactStrictMode: true,
  async redirects() {
    return [
      // 0. WWW TO NON-WWW CANONICAL REDIRECT
      {
        source: "/:path*",
        has: [
          {
            type: "header",
            key: "host",
            value: "www.playacleaning.com", // Replace with your exact domain if needed
          },
        ],
        destination: "https://playacleaning.com/:path*",
        permanent: true,
      },

      // 0.5. HEDI COMPLIANCE PURGE: Permanently remove risky nested housing offer landing path
      {
        source: "/services/premium-home-cleaning-offer/:city",
        destination: "/services/house-cleaning",
        permanent: true,
      },
      // Old city sub-pages of house cleaning (404 in Search Console) -> the service page
      {
        source: "/services/house-cleaning/(.+)",
        destination: "/services/house-cleaning",
        permanent: true,
      },
      // Old standalone URLs (404 in Search Console)
      {
        source: "/couch-cleaning",
        destination: "/services/upholstery-cleaning",
        permanent: true,
      },
      {
        source: "/same-day-cleaning-los-angeles",
        destination: "/services/same-day-cleaning",
        permanent: true,
      },

      // 0.6. Old offers page (price calculator) -> the main calculator, the only page with prices
      {
        source: "/offers",
        destination: "/cleaning-calculator",
        permanent: true,
      },

      // 0.7. Old Google Ads landing page (Playa/Deep campaign) -> deep cleaning
      {
        source: "/deep/:path*",
        destination: "/services/deep-cleaning",
        permanent: true,
      },

      // 0.8. Apartment size pages were merged into apartment cleaning (near-duplicate pages)
      ...["studio", "1-bedroom", "2-bedroom", "3-bedroom"].map((size) => ({
        source: `/services/${size}-apartment-cleaning`,
        destination: "/services/apartment-cleaning",
        permanent: true,
      })),

      // 1. FIX SERVICE SLUG MISMATCHES (Old/Short -> New Strapi Slugs)
      {
        source: "/services/maid-service/(.+)",
        destination: "/services/commercial-office-cleaning",
        permanent: true,
      },
      {
        source: "/services/houme-cleanig/:path*",
        destination: "/services/house-cleaning", // Or whichever you prefer as primary
        permanent: true,
      },
      {
        source: "/services/office-cleaning",
        destination: "/services/commercial-office-cleaning",
        permanent: true,
      },
      {
        source: "/services/office-cleaning/:path*",
        destination: "/services/commercial-office-cleaning",
        permanent: true,
      },

      // 2. LOCATION MIGRATION (Old structure -> New structure)
      // This maps your 11 active cities from the old /service-areas/ to /locations/
      {
        source:
          "/service-areas/:slug(santa-monica|culver-city|westchester|mar-vista|el-segundo|playa-del-rey|redondo-beach|pacific-palisades|marina-del-rey|west-los-angeles|playa-vista)",
        destination: "/locations/:slug",
        permanent: true,
      },

      // 3. SERVICE + CITY NESTED REDIRECTS (The "300 Pages" fix)
      // Redirects /services/ANY-SERVICE/ANY-CITY to the main Service page.
      // Example: /services/deep-cleaning/burbank -> /services/deep-cleaning
      {
        source: "/services/move-out-cleaning/(.+)",
        destination: "/services/move-out-cleaning",
        permanent: true,
      },
      {
        source: "/services/deep-cleaning/(.+)",
        destination: "/services/deep-cleaning",
        permanent: true,
      },
      {
        source: "/services/upholstery-cleaning/(.+)",
        destination: "/services/upholstery-cleaning",
        permanent: true,
      },
      {
        source: "/services/carpet-cleaning/(.+)",
        destination: "/services/carpet-cleaning",
        permanent: true,
      },
      {
        source: "/services/airbnb-cleaning/(.+)",
        destination: "/services/airbnb-cleaning",
        permanent: true,
      },
      {
        source: "/services/post-construction-cleaning/(.+)",
        destination: "/services/post-construction-cleaning",
        permanent: true,
      },
      // 4. Old /service-areas/<city> URLs -> the locations hub
      {
        source: "/service-areas/:path*",
        destination: "/locations",
        permanent: true,
      },

      // 5. MISC CLEANUP
      // {
      //   source: '/cleaning-calculator',
      //   destination: '/',
      //   permanent: true,
      // },
    ]
  },
}

export default nextConfig
