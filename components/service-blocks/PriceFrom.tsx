import Link from "next/link"
import { ServiceType } from "@/lib/booking"
import { HOME_TYPES } from "@/app/data/pricing"
import {
  SIZE_ROWS,
  bookingHref,
  fromPrice,
  priceFor,
  SERVICE_TYPE_LABEL,
} from "@/lib/service-pricing"

/** "From $X" and a price per home size, read from the calculator's price list */
export function PriceFrom({
  type,
  heading,
}: {
  type: ServiceType
  heading?: string
}) {
  const houseExtra = Math.round((HOME_TYPES.house.multiplier - 1) * 100)
  return (
    <section id="prices" className="container mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8 text-center">
        <p className="text-xs font-black tracking-[0.2em] text-primary-blue uppercase">
          {SERVICE_TYPE_LABEL[type]}
        </p>
        <h2 className="mt-3 text-3xl font-black md:text-4xl">
          {heading || "Price by home size"}
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">
          From <span className="font-black text-foreground">${fromPrice(type)}</span>{" "}
          for a 1-bedroom apartment. Houses are {houseExtra}% more. You pay after
          the cleaning.
        </p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <table className="w-full text-left text-sm md:text-base">
          <thead className="bg-muted/40 text-xs font-black tracking-widest text-foreground/70 uppercase">
            <tr>
              <th className="px-4 py-4 md:px-6">Home size</th>
              <th className="px-4 py-4 md:px-6">Apartment</th>
              <th className="px-4 py-4 md:px-6">House</th>
              <th className="px-4 py-4 md:px-6"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {SIZE_ROWS.map((r) => (
              <tr key={r.label}>
                <td className="px-4 py-4 font-bold md:px-6">{r.label}</td>
                <td className="px-4 py-4 md:px-6">${priceFor(type, r.beds, r.baths)}</td>
                <td className="px-4 py-4 md:px-6">
                  ${priceFor(type, r.beds, r.baths, "house")}
                </td>
                <td className="px-4 py-4 text-right md:px-6">
                  <Link
                    href={bookingHref(type, r.beds, r.baths)}
                    className="text-sm font-bold text-primary-blue hover:underline"
                  >
                    Book →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Bigger home or extras like inside cabinets?{" "}
        <Link href="/cleaning-calculator" className="font-bold text-primary-blue hover:underline">
          Get your exact price in the calculator
        </Link>
        .
      </p>
    </section>
  )
}
