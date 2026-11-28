import Link from "next/link"
import { cn } from "@/lib/utils"

/**
 * Optional SMS opt-in for US carrier A2P 10DLC review. Unchecked by default;
 * the form submits either way. Sent to the server as smsConsent=yes when ticked.
 */
export function SmsConsent({ className }: { className?: string }) {
  return (
    <label className={cn("flex cursor-pointer items-start gap-3 text-left text-xs leading-relaxed text-muted-foreground", className)}>
      <input
        type="checkbox"
        name="smsConsent"
        value="yes"
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-primary-blue"
      />
      <span>
        I agree to receive text messages from Playa Cleaning about my quote and booking. Msg
        frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help.
        See our{" "}
        <Link href="/privacy-policy" target="_blank" className="underline hover:text-primary-blue">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" target="_blank" className="underline hover:text-primary-blue">
          Terms
        </Link>
        .
      </span>
    </label>
  )
}
