import type { Metadata } from "next"
import { MessageSquareText } from "lucide-react"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"
import { GhlChatWidget } from "@/components/common/GhlChatWidget"

export const metadata: Metadata = {
  title: "Text Us",
  description: "Text Playa Cleaning about your cleaning in Los Angeles. Alicia will reply.",
  alternates: { canonical: "https://playacleaning.com/text-us" },
  openGraph: {
    title: "Text Us | Playa Cleaning",
    description: "Text us about your cleaning. Alicia will reply.",
    url: "https://playacleaning.com/text-us",
    siteName: "Playa Cleaning",
    type: "website",
  },
}

// A2P 10DLC opt-in page: the GHL chat widget is the only form here.
// The widget loads on this page only.
export default function TextUsPage() {
  return (
    <div>
      <BreadCrumbsUniversal />
      <main className="container mx-auto min-h-[50vh] max-w-2xl space-y-4 px-6 py-16">
        <div className="flex items-center gap-3">
          <MessageSquareText className="h-10 w-10 text-primary-blue" />
          <h1 className="text-4xl font-black text-foreground">Text Us</h1>
        </div>
        <p className="text-lg text-muted-foreground">
          Text us about your cleaning. Alicia will reply.
        </p>
      </main>

      <GhlChatWidget widgetId="6b0a3f0984c6650788d5ddc7" />
    </div>
  )
}
