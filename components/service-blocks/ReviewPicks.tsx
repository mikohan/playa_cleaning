import Image from "next/image"
import Link from "next/link"
import { testimonials } from "@/app/data/data"

/** A few real Google reviews, picked by name, with a link to all of them. */
export function ReviewPicks({ title, names }: { title: string; names: string[] }) {
  const picked = names.map((n) => {
    const t = testimonials.find((x) => x.userName === n)
    if (!t) throw new Error(`No review from ${n} in app/data/data.ts`)
    return t
  })
  return (
    <section className="container mx-auto max-w-5xl px-6 py-12">
      <h2 className="mb-6 text-3xl font-black">{title}</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {picked.map((t) => (
          <figure key={t.userName} className="rounded-2xl border border-border bg-card p-6">
            <blockquote className="text-foreground/85">“{t.text}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <Image
                src={t.image}
                alt={t.userName}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="font-bold">{t.userName}</span>
              <span className="ml-auto text-xs text-muted-foreground">Google review</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6">
        <Link href="/reviews" className="font-bold text-primary-blue hover:underline">
          Read all reviews →
        </Link>
      </p>
    </section>
  )
}
