"use server"

import { Resend } from "resend"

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

    return { success: true, message: "Application sent." }
  } catch (err: unknown) {
    console.error("💥 Job application send failed:", err)
    const msg = err instanceof Error ? err.message : "Unexpected error."
    return { success: false, message: msg }
  }
}
