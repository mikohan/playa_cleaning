import { VideoComponent } from "@/components/cleaning/VideoComponent"

/**
 * Alicia's kitchen video (720p, 4 MB): poster first, plays muted when it
 * scrolls into view. The homepage hero video is too heavy for every page.
 */
export function ServiceVideo({ title, text }: { title: string; text: string }) {
  return (
    <section className="container mx-auto max-w-5xl px-6 py-16">
      <div className="flex flex-col items-center gap-10 md:flex-row">
        <div className="md:flex-1">
          <h2 className="text-3xl font-black md:text-4xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{text}</p>
        </div>
        <div className="relative aspect-[9/16] w-full max-w-xs overflow-hidden rounded-3xl shadow-2xl">
          <VideoComponent
            source_mp4="/videos/ol-kitchen-720.mp4"
            source_webm="/videos/ol-kitchen-720.webm"
            poster="/videos/ol-kitchen-720-poster.webp"
            width="720"
            height="1280"
            autoPlay
            strategy="inView"
          />
        </div>
      </div>
    </section>
  )
}
