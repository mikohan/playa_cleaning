"use client"
import React, {
  useActionState,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Phone,
  Send,
  ShieldCheck,
  Wallet,
} from "lucide-react"

import AliciaPortrait from "@/public/images/cleaning/hero-4.png"
import { cn } from "@/lib/utils"
import {
  sendJobApplicationEmail,
  type JobApplicationState,
} from "@/lib/send-job-application"
import { COPY, type Lang } from "./content"
import {
  COOKIE_MAX_AGE,
  HEADLINE_COOKIE,
  QUOTE_COOKIE,
  variantIndex,
  type Variant,
} from "./ab"

function track(event: string, data: Record<string, string>) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event, ...data })
}

const PHONE_DISPLAY = process.env.NEXT_PUBLIC_COMPANY_PHONE || "(424) 356-2343"
const PHONE_LINK = process.env.NEXT_PUBLIC_COMPANY_PHONE_LINK || "+14243562343"
const TELEGRAM = "olesyavost" // Alicia's Telegram
const TELEGRAM_LINK = `https://t.me/${TELEGRAM}`
const BENEFIT_ICONS = [ShieldCheck, Wallet, CalendarDays, GraduationCap]

export interface JobPhoto {
  src: string
  alt: string
  href: string
  city: string
}

/** Keeps hyphenated words like "Лос-Анджелесе" on one line */
function NoBreakHyphens({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <React.Fragment key={i}>
          {i > 0 && " "}
          {w.includes("-") ? <span className="whitespace-nowrap">{w}</span> : w}
        </React.Fragment>
      ))}
    </>
  )
}

export const JobsPageClient = ({
  photos,
  headlineVariant,
  quoteVariant,
}: {
  photos: JobPhoto[]
  headlineVariant: Variant
  quoteVariant: Variant
}) => {
  const [lang, setLang] = useState<Lang>("ru")
  const t = COPY[lang]

  const [isPending, startTransition] = useTransition()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [hasCar, setHasCar] = useState<"yes" | "no" | null>(null)
  const ab = {
    jobs_headline_variant: headlineVariant,
    jobs_quote_variant: quoteVariant,
  }

  // Keep the same headline and quote for this visitor, and count the view
  useEffect(() => {
    document.cookie = `${HEADLINE_COOKIE}=${headlineVariant}; path=/jobs; max-age=${COOKIE_MAX_AGE}; samesite=lax`
    document.cookie = `${QUOTE_COOKIE}=${quoteVariant}; path=/jobs; max-age=${COOKIE_MAX_AGE}; samesite=lax`
    track("jobs_view", {
      jobs_headline_variant: headlineVariant,
      jobs_quote_variant: quoteVariant,
    })
  }, [headlineVariant, quoteVariant])
  const doneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (sent)
      doneRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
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
        pageUrl:
          typeof window !== "undefined" ? window.location.href : undefined,
        headlineVariant,
        quoteVariant,
      })
      if (res?.success) {
        setSent(true)
        track("jobs_apply", ab)
      } else setError(t.errorGeneric)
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

  const labelClass = "text-sm font-semibold text-foreground"
  const inputClass =
    "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3.5 text-base text-foreground transition outline-none placeholder:text-muted-foreground/60 focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/20"

  const segment = (active: boolean) =>
    cn(
      "flex-1 rounded-lg py-3 text-base font-bold transition outline-none focus-visible:ring-2 focus-visible:ring-primary-blue",
      active
        ? "bg-primary-blue text-white shadow-sm"
        : "text-foreground hover:bg-background"
    )

  const LangSwitch = (
    <div
      role="group"
      aria-label="Язык / Language"
      className="inline-flex rounded-full border border-border bg-background/80 p-1 text-sm font-bold shadow-sm backdrop-blur"
    >
      {(["ru", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={cn(
            "rounded-full px-4 py-1.5 transition",
            lang === l
              ? "bg-primary-blue text-white"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {l === "ru" ? "Русский" : "English"}
        </button>
      ))}
    </div>
  )

  return (
    <div lang={lang}>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-linear-to-b from-primary-blue/10 via-primary-blue/5 to-background">
        <div className="container mx-auto max-w-6xl px-4 pt-6 sm:px-6">
          <div className="flex justify-end">{LangSwitch}</div>
        </div>
        <div className="container mx-auto grid max-w-6xl items-center gap-10 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-10 lg:pb-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-blue/10 px-3 py-1 text-xs font-bold tracking-wider text-primary-blue uppercase">
              {t.eyebrow}
            </span>
            <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              <NoBreakHyphens
                text={t.headlines[variantIndex(headlineVariant)]}
              />
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {t.sub}
            </p>

            <ul className="mt-7 flex flex-wrap gap-2.5">
              {t.facts.map((f) => (
                <li
                  key={f}
                  className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm ring-1 ring-border"
                >
                  <CheckCircle2 size={16} className="text-primary-blue" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-blue px-7 py-4 text-lg font-bold text-white shadow-lg shadow-primary-blue/25 transition hover:bg-primary-blue/90"
              >
                {t.cta} <ArrowRight size={20} />
              </a>
              {/* Phone and Telegram always stay together */}
              <div className="flex shrink-0 items-center gap-1 whitespace-nowrap">
                <a
                  href={`tel:${PHONE_LINK}`}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-4 text-lg font-bold text-foreground transition hover:text-primary-blue"
                >
                  <Phone size={20} className="text-primary-blue" />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href={TELEGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-4 text-lg font-bold text-foreground transition hover:text-primary-blue"
                >
                  <Send size={20} className="text-primary-blue" />
                  Telegram
                </a>
              </div>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted shadow-2xl shadow-primary-blue/10">
              <Image
                src={AliciaPortrait}
                alt={t.quoteAuthor}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
            </div>
            <figcaption className="absolute right-4 -bottom-6 left-4 rounded-2xl bg-background p-5 shadow-xl ring-1 ring-border sm:right-8 sm:left-8">
              <p className="text-base leading-relaxed text-foreground">
                “{t.quotes[variantIndex(quoteVariant)]}”
              </p>
              <p className="mt-2 text-sm font-bold text-primary-blue">
                {t.quoteAuthor}
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────────── */}
      <section className="container mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {t.benefitsTitle}
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.benefits.map((b, i) => {
            const Icon = BENEFIT_ICONS[i] ?? CheckCircle2
            return (
              <div
                key={b.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-blue/10 text-primary-blue">
                  <Icon size={24} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-foreground">
                  {b.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {b.text}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Real job photos ──────────────────────────────────── */}
      {photos.length > 0 && (
        <section className="container mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t.photosTitle}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {photos.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-muted"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 90vw, 30vw"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-foreground backdrop-blur">
                  {p.city}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── Requirements + steps ─────────────────────────────── */}
      <section className="container mx-auto grid max-w-6xl gap-10 px-4 pb-20 sm:px-6 md:grid-cols-2">
        <div className="rounded-3xl bg-muted/50 p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {t.requirementsTitle}
          </h2>
          <ul className="mt-6 space-y-4">
            {t.requirements.map((r) => (
              <li
                key={r}
                className="flex items-center gap-3 text-lg font-semibold text-foreground"
              >
                <CheckCircle2
                  size={24}
                  className="shrink-0 text-primary-blue"
                />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-muted/50 p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {t.stepsTitle}
          </h2>
          <ol className="mt-6 space-y-4">
            {t.steps.map((s, i) => (
              <li
                key={s}
                className="flex items-center gap-4 text-lg text-foreground"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-blue text-base font-bold text-white">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Form ─────────────────────────────────────────────── */}
      <section
        id="apply"
        className="scroll-mt-24 bg-linear-to-b from-background to-primary-blue/10 pb-24"
      >
        <div className="container mx-auto max-w-2xl px-4 sm:px-6">
          {sent ? (
            <div
              ref={doneRef}
              className="animate-in scroll-mt-28 space-y-5 rounded-3xl border border-primary-blue/20 bg-card p-8 text-center shadow-xl duration-500 fade-in zoom-in sm:p-12"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-blue text-white shadow-lg shadow-primary-blue/20">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="text-2xl font-extrabold text-foreground">
                {t.successTitle}
              </h2>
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
              className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-xl sm:p-10"
            >
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
                  {t.formTitle}
                </h2>
                <p className="mt-2 text-base text-muted-foreground">
                  {t.formSub}
                </p>
              </div>

              <label className="block">
                <span className={labelClass}>{t.labels.fullName}</span>
                <input
                  required
                  name="fullName"
                  autoComplete="name"
                  className={inputClass}
                />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={labelClass}>{t.labels.phone}</span>
                  <input
                    required
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className={labelClass}>{t.labels.experience}</span>
                  <input
                    name="experience"
                    placeholder={t.placeholders.experience}
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="block">
                <span className={labelClass}>{t.labels.areas}</span>
                <input
                  name="areas"
                  placeholder={t.placeholders.areas}
                  className={inputClass}
                />
              </label>
              <div>
                <p className={labelClass}>{t.labels.car}</p>
                <div className="mt-1.5 flex gap-1 rounded-xl border border-border bg-muted/60 p-1">
                  <button
                    type="button"
                    aria-pressed={hasCar === "yes"}
                    onClick={() => setHasCar("yes")}
                    className={segment(hasCar === "yes")}
                  >
                    {t.labels.carYes}
                  </button>
                  <button
                    type="button"
                    aria-pressed={hasCar === "no"}
                    onClick={() => setHasCar("no")}
                    className={segment(hasCar === "no")}
                  >
                    {t.labels.carNo}
                  </button>
                </div>
              </div>
              <label className="block">
                <span className={labelClass}>{t.labels.start}</span>
                <input
                  name="start"
                  placeholder={t.placeholders.start}
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className={labelClass}>
                  {t.labels.message}{" "}
                  <span className="font-normal text-muted-foreground">
                    ({t.labels.optional})
                  </span>
                </span>
                <textarea
                  name="message"
                  rows={3}
                  className={cn(inputClass, "resize-none")}
                />
              </label>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-700 ring-1 ring-red-200 dark:bg-red-950/40 dark:text-red-300 dark:ring-red-900"
                >
                  {error} {PHONE_DISPLAY} · Telegram @{TELEGRAM}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-blue py-4 text-lg font-bold text-white shadow-lg shadow-primary-blue/25 transition hover:bg-primary-blue/90 active:scale-[0.99] disabled:opacity-50"
              >
                {isPending ? t.sending : t.submit}
                {!isPending && <ArrowRight size={20} />}
              </button>

              <p className="flex flex-wrap items-center justify-center gap-2 pt-1 text-sm text-muted-foreground">
                {t.preferCall}
                <span className="flex shrink-0 items-center gap-4 whitespace-nowrap">
                  <a
                    href={`tel:${PHONE_LINK}`}
                    className="inline-flex items-center gap-1.5 font-bold text-foreground hover:text-primary-blue"
                  >
                    <Phone size={16} className="text-primary-blue" />
                    {PHONE_DISPLAY}
                  </a>
                  <a
                    href={TELEGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-foreground hover:text-primary-blue"
                  >
                    <Send size={16} className="text-primary-blue" />
                    Telegram @{TELEGRAM}
                  </a>
                </span>
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
