import { t } from "@/i18n";
import { deliveryStats, deliverySummary } from "@/data/delivery"
import CountUp from "./CountUp"

export default function DeliveryRecord() {
  return (
    <section id="delivery" className="bg-white">
      <div className="mx-auto max-w-content px-5 py-16 lg:px-8 lg:py-24">
        {/* 딥그린의 넓고 단정한 납품실적 블록 */}
        <div className="rounded-2xl bg-forest-deep px-6 py-14 text-white lg:px-16 lg:py-20">
          <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">{t("CompanyPage.054")}</h2>
          <p className="mt-4 text-lg text-white/80 lg:text-xl">{deliverySummary.note}</p>

          <dl className="mt-12 grid gap-10 border-t border-white/20 pt-12 sm:grid-cols-3">
            {deliveryStats.map((stat) => (
              <div key={stat.id}>
                <dt className="text-base font-medium text-white/70 lg:text-lg">{stat.label}</dt>
                <dd className="mt-2 text-4xl font-bold tracking-tight lg:text-5xl" aria-label={stat.value}>
                  {stat.id === "count" ? <><CountUp end={deliverySummary.totalCount} />{t("CompanyPage.043")}</> : stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
