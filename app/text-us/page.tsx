import type { Metadata } from "next"
import Link from "next/link"
import { MessageSquareText } from "lucide-react"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"
import { QuoteForm } from "@/components/cleaning/CallToAction"

export const metadata: Metadata = {
  title: "Text Us",
  description:
    "Leave your number and get your house cleaning quote by text from Playa Cleaning in Los Angeles.",
  alternates: { canonical: "https://playacleaning.com/text-us" },
  openGraph: {
    title: "Text Us | Playa Cleaning",
    description: "Leave your number and get your cleaning quote by text.",
    url: "https://playacleaning.com/text-us",
    siteName: "Playa Cleaning",
    type: "website",
  },
}

export default function TextUsPage() {
  return (
    <div>
      <BreadCrumbsUniversal />
      <main className="container mx-auto max-w-2xl space-y-8 px-6 py-16">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <MessageSquareText className="h-10 w-10 text-primary-blue" />
            <h1 className="text-4xl font-black text-foreground">Text Us</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Tell us about your home and leave your mobile number. Tick the box
            to get texts, and Alicia will text you about your quote and booking.
          </p>
          <p className="text-muted-foreground">
            Texts come from Playa Cleaning at (424) 722-3720. We text about
            your quote and your booking: quotes, booking confirmations,
            reminders and a review request after the cleaning. Message
            frequency varies. Message and data rates may apply. Reply STOP to
            opt out, or HELP for help. Read our{" "}
            <Link href="/privacy-policy#sms" className="text-primary-blue underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms#sms" className="text-primary-blue underline">
              Terms
            </Link>
            .
          </p>
        </div>

        <QuoteForm formType="text_us_page" />
      </main>
    </div>
  )
}
