import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { BreadCrumbsUniversal } from "@/components/common/BreadCrumbsUniversal"
import { CalculatorCTA } from "@/components/newCleaning/CalculatorCTA"
import { QuickAnswer } from "@/components/service-blocks/QuickAnswer"
import { RelatedLinks } from "@/components/service-blocks/RelatedLinks"
import { faqNode } from "@/components/service-blocks/faq-schema"
import { businessRef } from "@/lib/business-schema"
import { GUIDES, GUIDE_BY_SLUG } from "@/app/data/guides"

interface Props {
  params: Promise<{ slug: string }>
}

const SITE = "https://playacleaning.com"
const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
const show = (t: string | (() => string)) => (typeof t === "function" ? t() : t)

export const dynamicParams = false

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const g = GUIDE_BY_SLUG[slug]
  if (!g) return {}
  const url = `${SITE}/guides/${slug}`
  return {
    title: { absolute: `${g.metaTitle} | Playa Cleaning` },
    description: g.description(),
    alternates: { canonical: url },
    openGraph: {
      title: g.title,
      description: g.description(),
      url,
      siteName: "Playa Cleaning",
      type: "article",
      publishedTime: g.published,
      modifiedTime: g.updated,
      images: [{ url: `${SITE}/og-image.jpg` }],
    },
  }
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const g = GUIDE_BY_SLUG[slug]
  if (!g) notFound()
  const url = `${SITE}/guides/${slug}`
  const faq = g.faq()

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: g.title,
        description: g.description(),
        datePublished: g.published,
        dateModified: g.updated,
        mainEntityOfPage: url,
        image: `${SITE}/og-image.jpg`,
        author: { "@type": "Person", name: "Alicia", jobTitle: "Owner", url: `${SITE}/about` },
        publisher: businessRef,
      },
      faqNode(`${url}#faq`, faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE}/guides` },
          { "@type": "ListItem", position: 3, name: g.title, item: url },
        ],
      },
    ],
  }

  return (
    <main className="pb-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadCrumbsUniversal />
      <article>
        <header className="container mx-auto max-w-4xl px-6 pt-10">
          <h1 className="text-4xl leading-tight font-black tracking-tight md:text-5xl">{g.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            By{" "}
            <Link href="/about" className="font-bold text-foreground hover:underline">
              Alicia
            </Link>
            , owner of Playa Cleaning · Updated{" "}
            {new Date(g.updated + "T12:00:00").toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </header>

        <QuickAnswer title="Short answer" text={g.answer()} />

        <nav className="container mx-auto max-w-4xl px-6">
          <p className="mb-2 text-xs font-black tracking-[0.2em] text-muted-foreground uppercase">
            In this guide
          </p>
          <ol className="list-decimal space-y-1 pl-6 text-primary-blue">
            {g.sections.map((s) => (
              <li key={s.h2}>
                <a href={`#${anchor(s.h2)}`} className="hover:underline">
                  {s.h2}
                </a>
              </li>
            ))}
            <li>
              <a href="#questions" className="hover:underline">
                Questions
              </a>
            </li>
          </ol>
        </nav>

        <div className="container mx-auto max-w-4xl px-6 py-8">
          {g.sections.map((s) => {
            const table = s.table?.()
            return (
              <section key={s.h2} id={anchor(s.h2)} className="mb-10 scroll-mt-24">
                <h2 className="mb-4 text-3xl font-black">{s.h2}</h2>
                {s.body?.map((b, i) => (
                  <p key={i} className="mb-4 text-lg leading-relaxed text-foreground/80">
                    {show(b)}
                  </p>
                ))}
                {s.list && (
                  <ul className="list-disc space-y-2 pl-6 text-lg text-foreground/80">
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
                {table && (
                  <div className="overflow-x-auto rounded-2xl border border-border">
                    <table className="w-full text-left">
                      <thead className="bg-muted/40 text-sm font-black">
                        <tr>
                          {table.head.map((h) => (
                            <th key={h} className="px-4 py-3">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {table.rows.map((r) => (
                          <tr key={r[0]}>
                            {r.map((c, i) => (
                              <td key={i} className={`px-4 py-3 ${i === 0 ? "font-bold" : ""}`}>
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )
          })}

          <section id="questions" className="scroll-mt-24">
            <h2 className="mb-6 text-3xl font-black">Questions</h2>
            {faq.map((f) => (
              <div key={f.question} className="mb-6">
                <h3 className="text-lg font-bold">{f.question}</h3>
                <p className="mt-1 text-lg text-foreground/80">{f.answer}</p>
              </div>
            ))}
          </section>

          {g.sources && (
            <section className="mt-10 text-sm text-muted-foreground">
              <p className="font-bold">Sources</p>
              <ul className="mt-2 list-disc pl-6">
                {g.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener" className="hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
      <RelatedLinks title="Related" links={[...g.related, { href: "/guides", label: "All guides" }]} />
      <CalculatorCTA />
    </main>
  )
}
