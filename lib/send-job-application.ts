"use server"

import { Resend } from "resend"
import { cookies, headers } from "next/headers"
import { sendMetaCapiEvent, resolveTestEventCode } from "./meta-capi"
import { META_TEST_COOKIE } from "./booking"

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "Playa Cleaning <order@playacleaning.com>"
const MANAGER_EMAIL = process.env.COMPANY_EMAIL || "angaralabllc@gmail.com"

export type JobApplicationState = {
  success?: boolean
  error?: string
  message?: string
}

export type JobApplicationPayload = {
  fullName: string
  phone: string
  yearsExperience: string
  areas: string
  hasCar: "yes" | "no"
  startDate: string
  message?: string
  pageUrl?: string
  /** Which A/B/C quote the applicant saw on /jobs */
  quoteVariant?: string
  /** Which A/B/C headline the applicant saw on /jobs */
  headlineVariant?: string
}

/**
 * Standalone sender for the /jobs application form.
 * Deliberately NOT routed through lib/resend.ts's executeLeadPipeline:
 * that pipeline always fires a Meta "Lead" conversion event, which is
 * meant for paid-ad cleaning-service leads, not job applicants. Keeping
 * this separate avoids polluting ad conversion data.
 *
 * Job applicants get their own Meta event, "SubmitApplication" (2026-12-01),
 * so the hiring ad can look for people who apply. Customer campaigns
 * optimize for "Lead" and never see it.
 */
export async function sendJobApplicationEmail(
  payload: JobApplicationPayload
): Promise<JobApplicationState> {
  try {
    const textBody = `
NEW JOB APPLICATION — PLAYA CLEANING
--------------------------------------------------
Name:                 ${payload.fullName}
Phone:                ${payload.phone}
Years of experience:  ${payload.yearsExperience || "Not given"}
LA areas:             ${payload.areas || "Not given"}
Has own car:          ${payload.hasCar === "yes" ? "Yes" : "No"}
Can start:            ${payload.startDate || "Not given"}
Message:              ${payload.message || "-"}
--------------------------------------------------
Headline shown:       ${payload.headlineVariant ? payload.headlineVariant.toUpperCase() : "Unknown"}
Quote shown:          ${payload.quoteVariant ? payload.quoteVariant.toUpperCase() : "Unknown"}
Source: ${payload.pageUrl || "Unknown"}
    `.trim()

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [MANAGER_EMAIL],
      subject: `New Job Application: ${payload.fullName}`,
      text: textBody,
    })

    if (error) {
      console.error("🚨 Resend Error [job_application]:", error)
      return { success: false, message: error.message }
    }

    // Tell Meta an application came in. A failure here never blocks the applicant.
    try {
      const reqHeaders = await headers()
      const jar = await cookies()
      await sendMetaCapiEvent({
        eventName: "SubmitApplication",
        eventId: `job_apply_${Date.now()}_${Math.floor(Math.random() * 1000000)}`,
        value: 0,
        eventSourceUrl: payload.pageUrl || reqHeaders.get("referer") || undefined,
        testEventCode: resolveTestEventCode(jar.get(META_TEST_COOKIE)?.value),
        user: {
          phone: payload.phone,
          clientIpAddress:
            reqHeaders.get("x-forwarded-for")?.split(",")[0] ||
            reqHeaders.get("x-real-ip") ||
            undefined,
          clientUserAgent: reqHeaders.get("user-agent") || undefined,
          fbc: jar.get("_fbc")?.value || undefined,
          fbp: jar.get("_fbp")?.value || undefined,
        },
      })
    } catch (capiErr) {
      console.error("[Meta CAPI] SubmitApplication failed:", capiErr)
    }

    return { success: true, message: "Application sent." }
  } catch (err: unknown) {
    console.error("💥 Job application send failed:", err)
    const msg = err instanceof Error ? err.message : "Unexpected error."
    return { success: false, message: msg }
  }
}
