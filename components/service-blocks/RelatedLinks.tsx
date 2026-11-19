import Link from "next/link"

export interface RelatedLink {
  href: string
  label: string
}

export function RelatedLinks({ title, links }: { title: string; links: RelatedLink[] }) {
  if (!links.length) return null
  return (
    <section className="container mx-auto max-w-5xl px-6 py-12">
      <h2 className="mb-6 text-2xl font-black">{title}</h2>
      <div className="flex flex-wrap gap-3">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-full border border-border px-4 py-2 text-sm font-bold text-foreground/80 transition-colors hover:border-primary-blue hover:text-primary-blue"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </section>
  )
}
