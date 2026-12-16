import { localePath, t } from "@/i18n";
import { assetUrl } from "@/lib/urls";
import { ArrowUpRight } from "lucide-react"

const imageClass = "h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"

export default function HomeProductShowcases() {
  return (
    <>
      <section aria-labelledby="dajaba-field-title" className="bg-[#f7f5f0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-content px-5 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.4fr] lg:gap-14">
            <div className="order-2 lg:order-1">
              <p className="inline-flex rounded-full border border-ink/20 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-ink-soft">FIELD STORY · 02</p>
              <h2 id="dajaba-field-title" className="mt-5 text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">{t("HomeProductShowcases.109")}<br />{t("CompanyPage.034")}</h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">{t("HomeProductShowcases.110")}</p>
              <a href={localePath("/products/dajaba-roll-trap")} className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm font-semibold text-ink transition hover:border-forest hover:text-forest">{t("HomeProductShowcases.111")}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
            <div className="order-1 grid grid-cols-[0.85fr_1.15fr] items-stretch gap-3 sm:gap-4 lg:order-2">
              <figure className="group relative aspect-[0.78/1] overflow-hidden rounded-2xl bg-[#d7d4c9]">
                <img src={assetUrl("/images/cases/dajaba-roll-trap-install.jpg")} alt={t("HomeProductShowcases.112")} className={imageClass} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-3 pb-4 pt-16 text-xs font-medium text-white sm:px-5 sm:text-sm">{t("HomeProductShowcases.113")}</figcaption>
              </figure>
              <figure className="group relative aspect-[0.95/1] overflow-hidden rounded-2xl bg-[#d7d4c9] sm:aspect-[1.15/1]">
                <img src={assetUrl("/images/cases/dajaba-roll-trap-capture.jpg")} alt={t("HomeProductShowcases.114")} className={imageClass} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-3 pb-4 pt-16 text-xs font-medium text-white sm:px-5 sm:text-sm">{t("HomeProductShowcases.115")}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="house-field-title" className="bg-[#eeeae0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-content px-5 lg:px-8">
          <header className="mb-9 max-w-3xl sm:mb-12">
            <p className="inline-flex rounded-full border border-ink/20 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-ink-soft">ABOUT DAEKWANG</p>
            <h2 id="house-field-title" className="mt-5 text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">{t("HomeProductShowcases.116")}<br className="sm:hidden" />{t("HomeProductShowcases.117")}</h2>
          </header>
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.75fr] lg:gap-16">
            <figure className="group relative aspect-[1.2/1] overflow-hidden rounded-2xl bg-[#d7d4c9] sm:aspect-[1.55/1]">
              <img src={assetUrl("/images/cases/house-trap-field.jpg")} alt={t("HomeProductShowcases.118")} className={imageClass} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-5 pb-4 pt-20 text-sm font-medium text-white sm:px-7 sm:pb-6">{t("HomeProductShowcases.119")}</figcaption>
            </figure>
            <div>
              <p className="text-base leading-relaxed text-ink sm:text-lg">{t("HomeProductShowcases.120")}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">{t("HomeProductShowcases.121")}</p>
              <a href={localePath("/products/house-trap")} className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm font-semibold text-ink transition hover:border-forest hover:text-forest">{t("HomeProductShowcases.122")}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
