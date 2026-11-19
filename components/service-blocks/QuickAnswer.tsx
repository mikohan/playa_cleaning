/** Short direct answer at the top of a page (what AI answers and Google quote) */
export function QuickAnswer({ title, text }: { title: string; text: string }) {
  return (
    <section className="container mx-auto max-w-4xl px-6 py-10">
      <div className="rounded-2xl border border-primary-blue/20 bg-primary-blue/5 p-6 md:p-8">
        <h2 className="mb-3 text-xs font-black tracking-[0.2em] text-primary-blue uppercase">
          {title}
        </h2>
        <p className="text-lg leading-relaxed text-foreground/85">{text}</p>
      </div>
    </section>
  )
}
