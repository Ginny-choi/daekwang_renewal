import { t } from "@/i18n";
import { assetUrl } from "@/lib/urls";
import { ArrowUpRight } from "lucide-react"
import { deliveryStats } from "@/data/delivery"
import PhotoPlaceholder from "./PhotoPlaceholder"

const cases = [
  {
    id: "greenhouse",
    title: t("ApplicationCases.001"),
    caption: t("ApplicationCases.002"),
    image: assetUrl("/images/hero-main-2.jpg"),
    alt: t("ApplicationCases.003"),
  },
  { id: "forest", title: t("ApplicationCases.004"), caption: t("ApplicationCases.005") },
  { id: "delivery", title: t("ApplicationCases.006"), caption: t("ApplicationCases.007") },
]

export default function ApplicationCases() {
  return (
    <section id="delivery" className="bg-[#f7f6f1] py-16 lg:py-24">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">FIELD & DELIVERY</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink lg:text-4xl">{t("ApplicationCases.008")}</h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-ink-soft lg:text-base">{t("ApplicationCases.009")}</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {cases.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-2xl bg-white">
              {item.image ? (
                <img src={item.image} alt={item.alt} className="aspect-[4/3] w-full scale-[1.22] object-cover" />
              ) : (
                <PhotoPlaceholder label={item.caption} />
              )}
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <h3 className="font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs text-ink-soft">{item.caption}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 rounded-2xl bg-forest-deep px-6 py-7 text-white sm:grid-cols-3 sm:px-8 lg:px-10">
          {deliveryStats.map((stat) => (
            <div key={stat.id} className="border-t border-white/25 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0 first:sm:border-l-0 first:sm:pl-0">
              <p className="text-sm text-white/70">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold lg:text-3xl">{stat.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">{t("ApplicationCases.010")}</p>
      </div>
    </section>
  )
}
