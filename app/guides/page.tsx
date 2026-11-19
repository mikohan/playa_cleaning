import { Metadata } from "next"
import Link from "next/link"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"
import { CalculatorCTA } from "@/components/newCleaning/CalculatorCTA"
import { GUIDES } from "@/app/data/guides"

export const metadata: Metadata = {
  title: "Cleaning Guides and Checklists | Playa Cleaning",
  description:
    "Plain-English cleaning guides from Alicia at Playa Cleaning: move-in and move-out checklists, deep vs regular cleaning, prices in Los Angeles and more.",
  alternates: { canonical: "https://playacleaning.com/guides" },
}

export default function GuidesPage() {
  return (
    <main className="pb-10">
      <BreadCrumbsUniversal />
      <section className="container mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-4xl font-black tracking-tight md:text-6xl">Cleaning Guides</h1>
        <p className="mt-5 text-xl text-muted-foreground">
          Checklists and answers from Alicia, the owner of Playa Cleaning.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary-blue"
            >
              <h2 className="text-xl font-black">{g.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{g.description()}</p>
            </Link>
          ))}
        </div>
      </section>
      <CalculatorCTA />
    </main>
  )
}
