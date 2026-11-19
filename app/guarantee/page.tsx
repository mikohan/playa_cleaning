import { Metadata } from "next"
import Link from "next/link"
import { ShieldCheck, RotateCcw, Wallet, CalendarX, Home } from "lucide-react"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"
import { CalculatorCTA } from "@/components/newCleaning/CalculatorCTA"
import { DEPOSIT_AMOUNT } from "@/lib/booking"
import { faqNode } from "@/components/service-blocks/faq-schema"

const URL = "https://playacleaning.com/guarantee"

export const metadata: Metadata = {
  title: "Our Guarantee: Free Re-Clean, Pay After | Playa Cleaning",
  description:
    "Pay after the cleaning, a free re-clean if anything was missed, insured and bonded, free cancellation a day ahead. Playa Cleaning's promises in plain words.",
  alternates: { canonical: URL },
}

// Every promise below matches the Terms of Service and the booking rules
const PROMISES = [
  {
    icon: Wallet,
    title: "You pay after the cleaning",
    text: `Nothing is charged before the visit. If you prefer, you can hold your date with a $${DEPOSIT_AMOUNT} deposit or pay in full when you book.`,
  },
  {
    icon: RotateCcw,
    title: "Free re-clean if something was missed",
    text: "If you're unhappy with any area I cleaned, tell me within 24 hours. I'll come back and clean that area again at no cost.",
  },
  {
    icon: ShieldCheck,
    title: "Insured, bonded and background-checked",
    text: "Playa Cleaning is a DBA of Angara Lab LLC and carries insurance and a bond. Claims for damage must be reported within 24 hours of the visit.",
  },
  {
    icon: CalendarX,
    title: "Free cancellation a day ahead",
    text: "Cancel or move your visit at least 24 hours before and there's no charge.",
  },
  {
    icon: Home,
    title: "The price you see is the price you pay",
    text: "Prices come from the calculator on this site, by bedrooms, bathrooms and the extras you pick. I confirm the date with you first.",
  },
]

const FAQ = [
  {
    question: "What if I'm not happy with the cleaning?",
    answer:
      "Tell me within 24 hours of the visit. I'll come back and clean the area again at no extra cost.",
  },
  {
    question: "When do I pay?",
    answer: `After the cleaning. You can also leave a $${DEPOSIT_AMOUNT} deposit or pay in full when you book.`,
  },
  {
    question: "Are you insured?",
    answer: "Yes. Playa Cleaning (Angara Lab LLC) is insured and bonded.",
  },
  {
    question: "Can I cancel?",
    answer:
      "Yes. With at least 24 hours' notice there's no charge. Late cancellations follow the Terms of Service.",
  },
]

export default function GuaranteePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [faqNode(`${URL}#faq`, FAQ)],
  }
  return (
    <main className="pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BreadCrumbsUniversal />
      <section className="container mx-auto max-w-4xl px-6 py-12 text-center">
        <h1 className="text-4xl font-black tracking-tight md:text-6xl">My Guarantee</h1>
        <p className="mt-5 text-xl text-muted-foreground">
          I&apos;m Alicia, the owner of Playa Cleaning. These are the promises I make on
          every visit.
        </p>
      </section>
      <section className="container mx-auto grid max-w-5xl grid-cols-1 gap-5 px-6 md:grid-cols-2">
        {PROMISES.map((p) => (
          <div key={p.title} className="rounded-2xl border border-border bg-card p-6">
            <p.icon className="h-8 w-8 text-primary-blue" />
            <h2 className="mt-4 text-xl font-black">{p.title}</h2>
            <p className="mt-2 text-foreground/80">{p.text}</p>
          </div>
        ))}
      </section>
      <section className="container mx-auto max-w-3xl px-6 py-14">
        <h2 className="mb-6 text-3xl font-black">Questions</h2>
        {FAQ.map((f) => (
          <div key={f.question} className="mb-6">
            <h3 className="text-lg font-bold">{f.question}</h3>
            <p className="mt-1 text-foreground/80">{f.answer}</p>
          </div>
        ))}
        <p className="mt-8 text-sm text-muted-foreground">
          The full rules are in the{" "}
          <Link href="/terms" className="font-bold text-primary-blue hover:underline">
            Terms of Service
          </Link>
          . See what customers say on the{" "}
          <Link href="/reviews" className="font-bold text-primary-blue hover:underline">
            reviews page
          </Link>
          .
        </p>
      </section>
      <CalculatorCTA />
    </main>
  )
}
