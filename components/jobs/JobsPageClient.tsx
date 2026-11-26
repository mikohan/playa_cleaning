"use client"
import React, {
  useActionState,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react"
import Image from "next/image"
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Phone,
  PhoneCall,
} from "lucide-react"

import AliciaPortrait from "@/public/images/cleaning/hero-4.png"
import { WaveDivider } from "@/components/common/WaveDivider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import {
  sendJobApplicationEmail,
  type JobApplicationState,
} from "@/lib/send-job-application"
import { COPY, type Lang } from "./content"

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_COMPANY_PHONE || "(424) 356-2343"
const PHONE_LINK = process.env.NEXT_PUBLIC_COMPANY_PHONE_LINK || "+14243562343"
const STEP_ICONS = [ClipboardList, PhoneCall, CalendarCheck]

export const JobsPageClient = () => {
  const [lang, setLang] = useState<Lang>("ru")
  const t = COPY[lang]

  const [isPending, startTransition] = useTransition()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [hasCar, setHasCar] = useState<"yes" | "no" | null>(null)
  const doneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (sent) doneRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [sent])

  const [, action] = useActionState<JobApplicationState, FormData>(
    async (_prevState, formData) => {
      const res = await sendJobApplicationEmail({
        fullName: (formData.get("fullName") as string) || "",
        phone: (formData.get("phone") as string) || "",
        yearsExperience: (formData.get("experience") as string) || "",
        areas: (formData.get("areas") as string) || "",
        hasCar: (formData.get("car") as "yes" | "no") || "no",
        startDate: (formData.get("start") as string) || "",
        message: (formData.get("message") as string) || "",
        pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
      })
      if (res?.success) setSent(true)
      else setError(t.errorGeneric)
      return res
    },
    { success: false }
  )

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    if (!hasCar) {
      setError(t.carRequired)
      return
    }
    const formData = new FormData(e.currentTarget)
    formData.set("car", hasCar)
    startTransition(async () => {
      await action(formData)
    })
  }

  const inputClass =
    "w-full rounded-2xl border-none bg-background px-4 py-4 sm:px-5 text-base text-foreground shadow-sm ring-1 ring-border transition-all outline-none placeholder:text-muted-foreground/70 focus:ring-2 focus:ring-primary-blue"

  const chip = (active: boolean) =>
    cn(
      "rounded-xl px-4 py-3 text-sm font-bold ring-1 transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary-blue active:scale-[0.97]",
      active
        ? "bg-primary-blue text-white ring-primary-blue shadow-md shadow-primary-blue/20"
        : "bg-background text-foreground ring-border hover:ring-primary-blue/50"
    )

  return (
    <>
      <div className="container mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <ToggleGroup
          type="single"
          value={lang}
          onValueChange={(v) => v && setLang(v as Lang)}
          variant="outline"
          className="w-fit"
          aria-label="Язык / Language"
        >
          <ToggleGroupItem value="ru">Русский</ToggleGroupItem>
          <ToggleGroupItem value="en">English</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <section className="relative mx-auto overflow-hidden" id="apply">
        <div className="relative mx-auto py-16 sm:py-24">
          <div className="absolute top-0 left-0 h-[30%] w-full bg-linear-180 from-top-blur/50 to-background" />
          <WaveDivider position="top" fill="var(--color-background)" />

          <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-5 lg:gap-16">
              <div className="order-last space-y-6 md:sticky md:top-24 md:order-first md:col-span-2">
                <div className="group relative h-96 overflow-hidden rounded-2xl bg-muted md:h-140">
                  <Image
                    src={AliciaPortrait}
                    alt="Alicia, owner of Playa Cleaning"
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-primary-blue/60 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 rounded-2xl bg-background/90 p-4 shadow-lg backdrop-blur">
                    <p className="text-sm leading-relaxed text-foreground">“{t.quote}”</p>
                    <p className="mt-2 text-sm font-bold text-primary-blue">{t.quoteAuthor}</p>
                  </div>
                </div>

                <ol className="space-y-3">
                  {t.steps.map((step, i) => {
                    const Icon = STEP_ICONS[i] ?? ClipboardList
                    return (
                      <li key={step} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-blue/10 text-primary-blue">
                          <Icon size={18} />
                        </span>
                        <span>
                          <span className="font-bold text-foreground">{i + 1}.</span> {step}
                        </span>
                      </li>
                    )
                  })}
                </ol>
              </div>

              <div className="z-30 space-y-8 md:col-span-3">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 text-sm font-bold tracking-widest text-primary-blue uppercase">
                    <CheckCircle2 size={16} /> {t.eyebrow}
                  </span>
                  <h1 className="text-4xl leading-[1.1] font-bold tracking-tight text-foreground md:text-5xl">
                    {t.headline}
                  </h1>
                  <p className="max-w-xl text-base text-muted-foreground">{t.sub}</p>
                </div>

                {sent ? (
                  <div
                    ref={doneRef}
                    className="max-w-xl scroll-mt-28 animate-in space-y-5 rounded-[2rem] border border-primary-blue/20 bg-primary-blue/5 p-6 text-center duration-500 fade-in zoom-in sm:p-10"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-blue text-white shadow-lg shadow-primary-blue/20">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">{t.successTitle}</h3>
                    <p className="text-muted-foreground">{t.successBody}</p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="text-sm font-bold text-primary-blue underline transition-colors hover:text-primary"
                    >
                      {t.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="relative z-20 max-w-xl space-y-7 rounded-[2rem] border border-border bg-card p-4 shadow-sm sm:p-8"
                  >
                    <fieldset className="space-y-3">
                      <label className="block space-y-1">
                        <span className="text-xs font-semibold text-muted-foreground uppercase">
                          {t.labels.fullName}
                        </span>
                        <input required name="fullName" autoComplete="name" className={inputClass} />
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <label className="space-y-1">
                          <span className="text-xs font-semibold text-muted-foreground uppercase">
                            {t.labels.phone}
                          </span>
                          <input required name="phone" type="tel" autoComplete="tel" className={inputClass} />
                        </label>
                        <label className="space-y-1">
                          <span className="text-xs font-semibold text-muted-foreground uppercase">
                            {t.labels.experience}
                          </span>
                          <input name="experience" className={inputClass} />
                        </label>
                      </div>
                      <label className="block space-y-1">
                        <span className="text-xs font-semibold text-muted-foreground uppercase">
                          {t.labels.areas}
                        </span>
                        <input name="areas" className={inputClass} />
                      </label>
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">{t.labels.car}</p>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            aria-pressed={hasCar === "yes"}
                            onClick={() => setHasCar("yes")}
                            className={chip(hasCar === "yes")}
                          >
                            {t.labels.carYes}
                          </button>
                          <button
                            type="button"
                            aria-pressed={hasCar === "no"}
                            onClick={() => setHasCar("no")}
                            className={chip(hasCar === "no")}
                          >
                            {t.labels.carNo}
                          </button>
                        </div>
                      </div>
                      <label className="block space-y-1">
                        <span className="text-xs font-semibold text-muted-foreground uppercase">
                          {t.labels.start}
                        </span>
                        <input name="start" className={inputClass} />
                      </label>
                      <label className="block space-y-1">
                        <span className="text-xs font-semibold text-muted-foreground uppercase">
                          {t.labels.message}
                        </span>
                        <textarea name="message" rows={3} className={cn(inputClass, "resize-none")} />
                      </label>
                    </fieldset>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-700 ring-1 ring-red-200 dark:bg-red-950/40 dark:text-red-300 dark:ring-red-900"
                      >
                        {error} {PHONE_DISPLAY}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isPending}
                      className="flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-primary-blue py-5 text-xl font-black text-white shadow-2xl shadow-primary-blue/20 transition-all hover:bg-primary-blue/90 active:scale-[0.98] disabled:opacity-50"
                    >
                      {isPending ? t.sending : t.submit}
                      {!isPending && <ArrowRight size={22} />}
                    </button>
                  </form>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <span className="text-sm text-muted-foreground">{t.preferCall}</span>
                  <a
                    href={`tel:${PHONE_LINK}`}
                    className="flex items-center gap-2 text-lg font-bold text-foreground transition-colors hover:text-primary-blue"
                  >
                    <span className="rounded-full bg-muted p-3">
                      <Phone size={20} className="text-primary-blue" />
                    </span>
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">{t.benefitsTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {t.benefits.map((b, i) => (
            <div key={b} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary-blue" />
              <p className="text-sm text-foreground">
                {b}
                {i === 1 && (
                  <span className="mt-2 block w-fit rounded-lg bg-accent-yellow/90 px-2.5 py-1 text-xs font-bold text-footer">
                    {t.payChip}
                  </span>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto max-w-5xl px-4 py-8 pb-20 sm:px-6">
        <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">{t.requirementsTitle}</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {t.requirements.map((r) => (
            <li
              key={r}
              className="flex items-center gap-2 rounded-2xl border border-border bg-card p-4 text-sm font-medium text-foreground"
            >
              <CheckCircle2 size={18} className="shrink-0 text-primary-blue" />
              {r}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
