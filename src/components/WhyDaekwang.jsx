import { t } from "@/i18n";
import { ClipboardCheck, Factory, Layers3 } from "lucide-react"
import { companyFacts } from "@/data/delivery"

const factIcons = [Factory, Layers3, ClipboardCheck]

export default function WhyDaekwang() {
  return (
    <section id="about" className="bg-[#f2f0e9] py-20 lg:py-28">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">DAEKWANG INDUSTRIAL</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink lg:text-5xl">{t("WhyDaekwang.224")}<br className="hidden lg:block" />{t("WhyDaekwang.225")}</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft lg:text-lg">{t("WhyDaekwang.226")}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {companyFacts.map((fact, index) => {
              const Icon = factIcons[index] || Factory
              return (
                <article key={fact.id} className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm lg:p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink">{fact.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{fact.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
