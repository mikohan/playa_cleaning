import "server-only"
import { cookies } from "next/headers"
import { Resend } from "resend"

// Sends every website lead into GoHighLevel (Playa Cleaning sub-account):
// upserts the contact, fills the custom fields and opens a card in the
// "Playa Cleaning Leads" pipeline at New Lead. Same logic as the Angara
// Steamers site, with Playa's own token and location.
// Never throws. If GHL fails, the error is logged and Vlad gets a 🔴 email;
// the customer still sees success (the lead email is the backup).

const GHL_API = "https://services.leadconnectorhq.com"
const GHL_VERSION = "2021-07-28"

// Not secrets: IDs of the Playa sub-account, pipeline and New Lead stage.
const LOCATION_ID = process.env.GHL_LOCATION_ID || "XlluLdOJTRAtprNu6yTK"
const PIPELINE_ID = process.env.GHL_PIPELINE_ID || "ppkUtL2vC9XRmSY5V42I"
const STAGE_NEW_LEAD = process.env.GHL_STAGE_NEW_LEAD || "07df657f-2a67-4be2-8149-85be46274d36"

// GHL custom field IDs (Playa Cleaning sub-account, created Nov 27, 2026)
const FIELD = {
  utmSource: "0TP1OelMvET2PPZ4XxxA",
  utmMedium: "bMsaIleU0E9z061aIugS",
  utmCampaign: "OhEhQWtI8zp3d3RzsOVL",
  utmContent: "7BAcvIk58WFcgfoZbil1",
  utmTerm: "EQOiQNrUP4tQrzjaBXxj",
  fbClickId: "r2RHspGit8eE54hhPFDX", // _fbc, or built from fbclid
  fbBrowserId: "md8ybuOqa815ul94UPV3", // _fbp
  leadEventId: "8LkbqTZY1kCGmcNnvrsT", // same event_id as the Meta Lead
  service: "SSwzqprmixqOpICcdQNH",
  homeType: "KLtCdjcYuNlZ4LV5Gks0",
  bedrooms: "CF5ST8XWCY9jtjv4Uhe6",
  bathrooms: "m6gw89FVDzv2OJtFa9uT",
  preferredDate: "xdbpx95fc4hH9Vd8k18f",
  paymentChoice: "j6t2Kz424pON3CTi2TGX",
  calculatorPrice: "0Gq77QzZOuPhL0VQqval",
  smsConsent: "qua34EHr4dcjLbn1opbd", // "yes, <date time PT>" or "no, <date time PT>"
} as const

/** Cookie set by components/common/UtmCapture.tsx when a visitor lands with UTM tags or fbclid. */
export const ATTRIBUTION_COOKIE = "playa_attr"

export type LeadFormName =
  | "Quote form"
  | "Hero popup"
  | "Text us page"
  | "Calculator booking"
  | "Hero calculator"
  | "Carpet form"

export interface GhlLead {
  form: LeadFormName
  name?: string
  phone?: string
  email?: string
  address?: string
  postalCode?: string
  service?: string
  homeType?: string
  bedrooms?: string
  bathrooms?: string
  preferredDate?: string
  paymentChoice?: string
  /** SMS opt-in checkbox on the form (undefined = form has no checkbox) */
  smsConsent?: boolean
  /** Price from the site price config (server-calculated). Card value. */
  price?: number
  eventId?: string
  fbc?: string
  fbp?: string
  pageUrl?: string
  /** Free text added as a note on the contact */
  note?: string
}

export interface GhlResult {
  ok: boolean
  contactId?: string
  error?: string
}

function ghlHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Version: GHL_VERSION,
    "Content-Type": "application/json",
    Accept: "application/json",
  }
}

// "(213) 555-1234" -> "+12135551234"
function toE164(phone: string): string {
  const digits = phone.replace(/\D/g, "")
  if (digits.length === 10) return `+1${digits}`
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`
  return phone
}

const clean = (v?: string) => {
  const s = (v || "").trim()
  return s && !/^(not given|no email|no phone( provided)?|new client|unknown source)$/i.test(s) ? s : ""
}

interface Attribution {
  source: string
  medium: string
  campaign: string
  content: string
  term: string
  fbclid: string
  landing: string
}

/** UTM tags and click IDs from the visitor's cookies (read on the server). */
async function readAttribution(): Promise<{ attr: Partial<Attribution>; fbc?: string; fbp?: string }> {
  try {
    const jar = await cookies()
    let attr: Partial<Attribution> = {}
    const raw = jar.get(ATTRIBUTION_COOKIE)?.value
    if (raw) {
      try {
        attr = JSON.parse(raw)
      } catch {
        attr = JSON.parse(decodeURIComponent(raw))
      }
    }
    return { attr, fbc: jar.get("_fbc")?.value, fbp: jar.get("_fbp")?.value }
  } catch {
    return { attr: {} }
  }
}

async function ghlFetch(path: string, token: string, init: RequestInit = {}) {
  const res = await fetch(`${GHL_API}${path}`, {
    ...init,
    headers: ghlHeaders(token),
    signal: AbortSignal.timeout(10_000),
  })
  const text = await res.text()
  let body: unknown = text
  try {
    body = JSON.parse(text)
  } catch {}
  return { ok: res.ok, status: res.status, body: body as Record<string, unknown> }
}

/** Sends a lead to GHL. Never throws; on failure logs and emails Vlad a 🔴 alert. */
export async function sendLeadToGhl(lead: GhlLead): Promise<GhlResult> {
  const result = await pushLead(lead).catch((e: unknown) => ({
    ok: false,
    error: e instanceof Error ? e.message : String(e),
  }))
  if (!result.ok) {
    console.error(`GHL: lead from "${lead.form}" not saved:`, result.error)
    await sendGhlAlert(lead, result.error || "unknown error")
  }
  return result
}

async function pushLead(lead: GhlLead): Promise<GhlResult> {
  const token = process.env.GHL_API_TOKEN
  if (!token) return { ok: false, error: "GHL_API_TOKEN is not set on the server" }

  const phone = clean(lead.phone)
  const email = clean(lead.email)
  if (!phone && !email) return { ok: false, error: "lead has no phone or email" }

  const { attr, fbc: fbcCookie, fbp: fbpCookie } = await readAttribution()
  const fbclid = clean(attr.fbclid)
  const fbc =
    clean(lead.fbc) || clean(fbcCookie) || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : "")
  const fbp = clean(lead.fbp) || clean(fbpCookie)

  const name = clean(lead.name)
  const [firstName, ...rest] = name.split(/\s+/)
  const isTest = /^test\b/i.test(name)
  const source = `Website – ${lead.form}`

  const values: [string, string | number | undefined][] = [
    [FIELD.utmSource, clean(attr.source)],
    [FIELD.utmMedium, clean(attr.medium)],
    [FIELD.utmCampaign, clean(attr.campaign)],
    [FIELD.utmContent, clean(attr.content)],
    [FIELD.utmTerm, clean(attr.term)],
    [FIELD.fbClickId, fbc],
    [FIELD.fbBrowserId, fbp],
    [FIELD.leadEventId, clean(lead.eventId)],
    [FIELD.service, clean(lead.service)],
    [FIELD.homeType, clean(lead.homeType)],
    [FIELD.bedrooms, clean(lead.bedrooms)],
    [FIELD.bathrooms, clean(lead.bathrooms)],
    [FIELD.preferredDate, clean(lead.preferredDate)],
    [FIELD.paymentChoice, clean(lead.paymentChoice)],
    [FIELD.calculatorPrice, lead.price && lead.price > 0 ? lead.price : undefined],
    [
      FIELD.smsConsent,
      lead.smsConsent === undefined
        ? undefined
        : `${lead.smsConsent ? "yes" : "no"}, ${new Date().toLocaleString("en-US", {
            timeZone: "America/Los_Angeles",
            dateStyle: "medium",
            timeStyle: "short",
          })} PT`,
    ],
  ]
  const customFields = values
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([id, field_value]) => ({ id, field_value }))

  // 1. Create or update the contact (GHL matches by phone or email)
  const upsert = await ghlFetch("/contacts/upsert", token, {
    method: "POST",
    body: JSON.stringify({
      locationId: LOCATION_ID,
      ...(firstName ? { firstName } : {}),
      ...(rest.length ? { lastName: rest.join(" ") } : {}),
      ...(phone ? { phone: toE164(phone) } : {}),
      ...(email ? { email } : {}),
      ...(clean(lead.address) ? { address1: clean(lead.address) } : {}),
      ...(clean(lead.postalCode) ? { postalCode: clean(lead.postalCode) } : {}),
      source,
      tags: isTest ? ["website lead", "test"] : ["website lead"],
      customFields,
    }),
  })
  const contactId = (upsert.body?.contact as { id?: string } | undefined)?.id
  if (!upsert.ok || !contactId) {
    return { ok: false, error: `contact upsert failed (${upsert.status}): ${JSON.stringify(upsert.body).slice(0, 300)}` }
  }

  // 2. The request details as a note on the contact
  const noteLines = [
    `${source}${lead.pageUrl ? ` (${lead.pageUrl})` : ""}`,
    lead.note?.trim(),
    attr.landing ? `First landing page with tags: ${attr.landing}` : "",
  ].filter(Boolean)
  await ghlFetch(`/contacts/${contactId}/notes`, token, {
    method: "POST",
    body: JSON.stringify({ body: noteLines.join("\n") }),
  }).catch((e) => console.error("GHL: note failed", e))

  // 3. One open card per contact in the Playa pipeline
  const value = lead.price && lead.price > 0 ? lead.price : 0
  const search = await ghlFetch(
    `/opportunities/search?location_id=${LOCATION_ID}&pipeline_id=${PIPELINE_ID}&contact_id=${contactId}&status=open`,
    token
  )
  const existing = (search.body?.opportunities as { id?: string }[] | undefined)?.[0]
  if (search.ok && existing?.id) {
    if (value > 0) {
      const upd = await ghlFetch(`/opportunities/${existing.id}`, token, {
        method: "PUT",
        body: JSON.stringify({ monetaryValue: value }),
      })
      if (!upd.ok) return { ok: false, contactId, error: `card value update failed (${upd.status})` }
    }
    return { ok: true, contactId }
  }

  const label = name || phone || email
  const opp = await ghlFetch("/opportunities/", token, {
    method: "POST",
    body: JSON.stringify({
      locationId: LOCATION_ID,
      pipelineId: PIPELINE_ID,
      pipelineStageId: STAGE_NEW_LEAD,
      contactId,
      name: `${label} - ${lead.form}`,
      status: "open",
      monetaryValue: value,
      source,
    }),
  })
  if (!opp.ok) {
    return { ok: false, contactId, error: `card create failed (${opp.status}): ${JSON.stringify(opp.body).slice(0, 300)}` }
  }
  return { ok: true, contactId }
}

/** Paid online (Stripe): tag the contact and put the paid amount on its card. Never throws. */
export async function markPaidInGhl(args: {
  name: string
  phone: string
  email: string
  paid: number
  total: number
  bookingId: string
}): Promise<void> {
  const lead: GhlLead = {
    form: "Calculator booking",
    name: args.name,
    phone: args.phone,
    email: args.email,
    price: args.total,
    note: `PAID ONLINE $${args.paid} of $${args.total} (booking ${args.bookingId}).`,
  }
  const res = await sendLeadToGhl(lead)
  const token = process.env.GHL_API_TOKEN
  if (!res.ok || !res.contactId || !token) return
  await ghlFetch(`/contacts/${res.contactId}/tags`, token, {
    method: "POST",
    body: JSON.stringify({ tags: ["paid online"] }),
  }).catch((e) => console.error("GHL: paid tag failed", e))
}

// ── 🔴 alert to Vlad when a lead did not reach GHL ─────────────

const resend = new Resend(process.env.RESEND_API_KEY)
const ALERT_FROM = (process.env.RESEND_FROM_EMAIL || "Playa Cleaning <order@playacleaning.com>").trim()
const ALERT_TO = (process.env.GHL_ALERT_EMAIL || "manheeusa@gmail.com").trim()

async function sendGhlAlert(lead: GhlLead, error: string) {
  const who = [clean(lead.name), clean(lead.phone), clean(lead.email)].filter(Boolean).join(", ")
  try {
    await resend.emails.send({
      from: ALERT_FROM,
      to: [ALERT_TO],
      subject: `🔴 Playa lead not in GHL: ${who || lead.form}`,
      text: [
        `A website lead did not reach GHL (Playa Cleaning sub-account).`,
        `The customer saw success, and the normal lead email still went out.`,
        ``,
        `Form: ${lead.form}`,
        `Lead: ${who || "no name/phone"}`,
        lead.service ? `Service: ${lead.service}` : "",
        lead.price ? `Price: $${lead.price}` : "",
        lead.pageUrl ? `Page: ${lead.pageUrl}` : "",
        ``,
        `Error: ${error}`,
        ``,
        `Add the lead to GHL by hand. If the error says GHL_API_TOKEN is not set, add it to the server env and restart the site.`,
      ]
        .filter((l) => l !== "")
        .join("\n"),
    })
  } catch (e) {
    console.error("GHL: alert email failed", e)
  }
}
