"use server"

import { Resend, CreateEmailOptions } from "resend"
import { headers } from "next/headers"
import { sendMetaCapiEvent, resolveTestEventCode } from "./meta-capi"
import { sendLeadToGhl, type GhlLead } from "./ghl"
import { PRICING_MATRICES } from "@/app/data/pricing"

// ==========================================
// TESTING & ENVIRONMENT CONFIGURATION
// ==========================================
// Meta Test Events: see resolveTestEventCode in ./meta-capi and components/common/MetaTestLink.tsx
const ENABLE_EMAIL_SENDING = true

// Unified Configuration Properties
const resend = new Resend(process.env.RESEND_API_KEY)
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "Playa Cleaning <order@playacleaning.com>"
const MANAGER_EMAIL = process.env.COMPANY_EMAIL || "angaralabllc@gmail.com"

export type FormState = {
  success?: boolean
  error?: string
  message?: string
  eventId?: string
}

interface PipelinePayload {
  eventIdPrefix: string
  clientEventId?: string
  subject: string
  textMessage: string
  /** Page the form was sent from (Meta event_source_url) */
  pageUrl?: string
  /** Visitor's ?meta_test= code (checked in resolveTestEventCode) */
  testEventCode?: string
  userData: {
    phone: string
    username?: string
    email?: string
    fbc?: string
    fbp?: string
  }
  customData: {
    value: number
  }
  /** Lead for GHL (Playa Cleaning sub-account). eventId is filled in here. */
  ghl?: Omit<GhlLead, "eventId">
}

/**
 * CORE PIPELINE ENGINE (Private)
 * Orchestrates Transactional Emails and standardizes Meta Conversion API delivery.
 */
async function executeLeadPipeline(
  payload: PipelinePayload
): Promise<FormState> {
  const sharedEventId =
    payload.clientEventId ||
    `${payload.eventIdPrefix}_${Date.now()}_${Math.floor(Math.random() * 1000000)}`

  // GHL runs alongside the email. It never throws; a GHL failure emails Vlad a
  // 🔴 alert and the customer still sees success when the email went out.
  const ghlPromise = payload.ghl
    ? sendLeadToGhl({ ...payload.ghl, eventId: sharedEventId })
    : Promise.resolve(null)

  try {
    // 1. Email dispatch
    if (ENABLE_EMAIL_SENDING) {
      const emailOptions: CreateEmailOptions = {
        from: FROM_EMAIL,
        to: [MANAGER_EMAIL],
        subject: payload.subject,
        text: payload.textMessage,
      }

      const emailTransmission = await resend.emails.send(emailOptions)

      if (emailTransmission.error) {
        console.error(
          `🚨 Resend Error [${payload.eventIdPrefix}]:`,
          emailTransmission.error
        )
        // The lead is still saved if GHL got it
        const ghl = await ghlPromise
        if (ghl?.ok) {
          return { success: true, message: "Lead saved in GHL.", eventId: sharedEventId }
        }
        return {
          success: false,
          message: emailTransmission.error.message,
          eventId: sharedEventId,
        }
      }
    } else {
      console.log(
        `[PIPELINE] Email sending is currently disabled via config toggle.`
      )
    }

    // 3. Extract Client Network Meta Info from Next.js Headers
    const reqHeaders = await headers()
    const userAgent = reqHeaders.get("user-agent") || ""
    const ipAddress =
      reqHeaders.get("x-forwarded-for")?.split(",")[0] ||
      reqHeaders.get("x-real-ip") ||
      "127.0.0.1"

    // 4. Hand off the data packet to your helper module file
    const capiResult = await sendMetaCapiEvent({
      eventName: "Lead",
      eventId: sharedEventId,
      value: payload.customData.value,
      eventSourceUrl: payload.pageUrl || reqHeaders.get("referer") || undefined,
      testEventCode: resolveTestEventCode(payload.testEventCode),
      user: {
        phone: payload.userData.phone,
        first_name: payload.userData.username,
        fn: payload.userData.username,
        email:
          payload.userData.email && payload.userData.email !== "No Email"
            ? payload.userData.email
            : undefined,
        clientIpAddress: ipAddress,
        clientUserAgent: userAgent,
        fbc: payload.userData.fbc || undefined,
        fbp: payload.userData.fbp || undefined,
      },
    })

    console.log(
      `Meta CAPI Result [${payload.eventIdPrefix}]:`,
      JSON.stringify(capiResult)
    )

    await ghlPromise

    return {
      success: true,
      message: "Lead processed successfully.",
      eventId: sharedEventId,
    }
  } catch (err: unknown) {
    console.error(
      `💥 Unhandled Core Pipeline Exception [${payload.eventIdPrefix}]:`,
      err
    )
    const ghl = await ghlPromise
    if (ghl?.ok) {
      return { success: true, message: "Lead saved in GHL.", eventId: sharedEventId }
    }
    const msg =
      err instanceof Error ? err.message : "Unexpected transmission crash."
    return {
      success: false,
      message: msg,
      eventId: sharedEventId,
    }
  }
}

// ==========================================
// EXPORTED ENTRY POINTS (Public API)
// ==========================================

export const sendEmail = async (
  prevState: FormState,
  formData: FormData
): Promise<FormState> => {
  const clientEventId = formData.get("clientEventId") as string
  const username = (formData.get("username") as string) || "New Client"
  const phone = (formData.get("phone") as string) || "No Phone Provided"
  const bedrooms = (formData.get("bedrooms") as string) || "1"
  const bathrooms = (formData.get("bathrooms") as string) || "1"
  const serviceType = (formData.get("serviceType") as string) || "Deep"
  const pageUrl = (formData.get("pageUrl") as string) || "Unknown Source"
  const metaTest = (formData.get("metaTestCode") as string) || undefined
  const zip = ((formData.get("zip") as string) || "").trim() || "Not given"
  const homeSize = (formData.get("homeSize") as string) || "Not given"

  const SERVICE_NAMES: Record<string, string> = {
    standard: "Standard Cleaning",
    deep: "Deep Cleaning",
    move: "Move In/Out Cleaning",
    post: "Post-Construction Cleaning",
  }
  const serviceName = SERVICE_NAMES[serviceType] || serviceType

  const fbc = (formData.get("fbc") as string) || undefined
  const fbp = (formData.get("fbp") as string) || undefined
  const formType = (formData.get("form_type") as string) || ""
  const smsConsent = formData.get("smsConsent") === "yes"

  const orderTime = new Date().toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
  })

  const textBody = `
NEW LEAD RECEIVED:
--------------------------
Name: ${username}
Phone: ${phone}
Service: ${serviceName}
Bedrooms: ${bedrooms} / Bathrooms: ${bathrooms}
Home size: ${homeSize}
ZIP: ${zip}
Texts OK (SMS consent): ${smsConsent ? "yes" : "no"}
SOURCE: Sent From: ${pageUrl} / Time: ${orderTime}
  `.trim()

  const roomsPart = bedrooms === "Not given" ? "" : ` ${bedrooms}BR/${bathrooms}BA`
  return executeLeadPipeline({
    eventIdPrefix: "lead",
    clientEventId,
    subject: `NEW LEAD: ${serviceName}${roomsPart} - ${username}`,
    textMessage: textBody,
    pageUrl: pageUrl === "Unknown Source" ? undefined : pageUrl,
    testEventCode: metaTest,
    userData: { phone, fbc, fbp },
    customData: { value: 165 },
    ghl: {
      form:
        formType === "modal_quick_quote"
          ? "Hero popup"
          : formType === "text_us_page"
            ? "Text us page"
            : "Quote form",
      name: username,
      phone,
      postalCode: zip,
      service: serviceName,
      bedrooms,
      bathrooms,
      smsConsent,
      fbc,
      fbp,
      pageUrl: pageUrl === "Unknown Source" ? undefined : pageUrl,
      note: `Home size: ${homeSize} sq ft. ZIP: ${zip}.`,
    },
  })
}

export const sendSteamEmail = async (
  prevState: FormState,
  formData: FormData
): Promise<FormState> => {
  const clientEventId = formData.get("clientEventId") as string
  const username = (formData.get("username") as string) || "New Client"
  const phone = (formData.get("phone") as string) || "No Phone"
  const email = (formData.get("email") as string) || "No Email"
  const itemsToClean =
    (formData.get("itemsToClean") as string) || "Not specified"
  const smsConsent = formData.get("smsConsent") === "yes"

  const fbc = (formData.get("fbc") as string) || undefined
  const fbp = (formData.get("fbp") as string) || undefined
  const pageUrl = (formData.get("pageUrl") as string) || undefined
  const metaTest = (formData.get("metaTestCode") as string) || undefined

  const orderTime = new Date().toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
  })

  const leadTable = `
LEAD DETAILS: PLAYA CLEANING (CARPET & UPHOLSTERY)
--------------------------------------------------
CUSTOMER:     ${username}
PHONE:        ${phone}
EMAIL:        ${email}
ITEMS:        ${itemsToClean}
TEXTS OK:     ${smsConsent ? "yes" : "no"}
--------------------------------------------------
  `.trim()

  return executeLeadPipeline({
    eventIdPrefix: "steam_lead",
    clientEventId,
    subject: `🔥 STEAM LEAD: ${username}`,
    textMessage: leadTable,
    pageUrl,
    testEventCode: metaTest,
    userData: { phone, email, fbc, fbp },
    customData: { value: 150 },
    ghl: {
      form: "Carpet form",
      name: username,
      phone,
      email,
      service: "Carpet & upholstery cleaning",
      smsConsent,
      fbc,
      fbp,
      pageUrl,
      note: `Items to clean: ${itemsToClean}`,
    },
  })
}

export async function sendBookingEmail(formData: {
  beds: string
  baths: string
  phone: string
  username?: string
  price: number
  fbc?: string
  fbp?: string
  pageUrl?: string
  metaTestCode?: string
}) {
  const calculatorTextBody = `
NEW BOOKING INQUIRY (CALCULATOR)
--------------------------------------------------
Phone: ${formData.phone}
Layout: ${formData.beds} Beds / ${formData.baths} Baths
Quoted Target: $${formData.price}
--------------------------------------------------
  `.trim()

  return executeLeadPipeline({
    eventIdPrefix: "calc_lead",
    subject: `New Booking Request: ${formData.beds} Bed / ${formData.baths} Bath`,
    textMessage: calculatorTextBody,
    pageUrl: formData.pageUrl,
    testEventCode: formData.metaTestCode,
    userData: {
      phone: formData.phone,
      fbc: formData.fbc,
      fbp: formData.fbp,
    },
    customData: { value: formData.price },
    ghl: {
      form: "Hero calculator",
      phone: formData.phone,
      service: "Standard Cleaning",
      bedrooms: formData.beds,
      bathrooms: formData.baths,
      // Price only from the site price config, never from the browser
      price: standardPrice(formData.beds, formData.baths),
      fbc: formData.fbc,
      fbp: formData.fbp,
      pageUrl: formData.pageUrl,
    },
  })
}

function standardPrice(beds: string, baths: string): number | undefined {
  const row = PRICING_MATRICES.STANDARD[beds as keyof typeof PRICING_MATRICES.STANDARD]
  const price = row ? (row as Record<string, number>)[baths] : undefined
  return typeof price === "number" && price > 0 ? price : undefined
}
