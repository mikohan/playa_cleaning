"use client"

import { useEffect } from "react"

const LOADER_SRC = "https://widgets.leadconnectorhq.com/loader.js"

/**
 * GHL chat widget for one page only. Next.js keeps scripts loaded across
 * page changes, so this adds the widget when the page opens and removes it
 * when the visitor leaves, keeping it off every other page.
 */
export function GhlChatWidget({ widgetId }: { widgetId: string }) {
  useEffect(() => {
    const script = document.createElement("script")
    script.src = LOADER_SRC
    script.async = true
    script.dataset.resourcesUrl = "https://widgets.leadconnectorhq.com/chat-widget/loader.js"
    script.dataset.widgetId = widgetId
    script.dataset.ghlPageWidget = "1"
    document.body.appendChild(script)

    return () => {
      script.remove()
      document.querySelectorAll("chat-widget").forEach((el) => el.remove())
    }
  }, [widgetId])

  return null
}
