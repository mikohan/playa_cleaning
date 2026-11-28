"use client"

import { useEffect } from "react"
import Cookies from "js-cookie"

const ATTRIBUTION_COOKIE = "playa_attr" // read on the server in lib/ghl.ts
const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"] as const

/**
 * Remembers where a visitor came from. When a page opens with UTM tags or
 * fbclid, they are saved for 30 days (the newest tagged visit wins), so a lead
 * sent later from any page still carries its source into GHL.
 */
export function UtmCapture() {
  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    if (!KEYS.some((k) => p.get(k))) return
    const attr = {
      source: p.get("utm_source") || "",
      medium: p.get("utm_medium") || "",
      campaign: p.get("utm_campaign") || "",
      content: p.get("utm_content") || "",
      term: p.get("utm_term") || "",
      fbclid: p.get("fbclid") || "",
      landing: `${window.location.origin}${window.location.pathname}`,
    }
    Cookies.set(ATTRIBUTION_COOKIE, JSON.stringify(attr), { expires: 30, sameSite: "Lax" })
  }, [])
  return null
}
