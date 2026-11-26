import { Metadata } from "next"
import { JobsPageClient } from "@/components/jobs/JobsPageClient"

export const metadata: Metadata = {
  title: "Join Our Team | Playa Cleaning",
  description:
    "Playa Cleaning is hiring a house cleaner in Los Angeles. Steady, long-term work, official W-2 employment, guaranteed weekly pay.",
  alternates: {
    canonical: "https://playacleaning.com/jobs",
  },
}

export default function JobsPage() {
  return <JobsPageClient />
}
