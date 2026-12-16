import { t } from "@/i18n";
import { assetUrl } from "@/lib/urls";
import { Factory, Landmark, Leaf, Sprout } from "lucide-react"

const strengths = [
  { icon: Sprout, title: "SINCE 1990", detail: t("HomeFieldImages.095") },
  { icon: Factory, title: t("HomeFieldImages.096"), detail: t("HomeFieldImages.097") },
  { icon: Leaf, title: t("HomeFieldImages.098"), detail: t("HomeFieldImages.099") },
  { icon: Landmark, title: t("HomeFieldImages.100"), detail: t("HomeFieldImages.101") },
]

export default function HomeFieldImages() {
  return (
    <section aria-labelledby="field-gallery-title" className="bg-[#eeeae0] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <p className="mx-auto inline-flex rounded-full border border-ink/20 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-ink-soft">DAEKWANG INDUSTRIAL</p>
          <h2 id="field-gallery-title" className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">{t("HomeFieldImages.102")}<br className="hidden sm:block" />{t("HomeFieldImages.103")}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">{t("HomeFieldImages.104")}</p>
        </header>

        <div className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-[1.8fr_0.9fr] sm:gap-4 lg:mt-14">
          <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#d7d4c9] sm:aspect-[1.6/1]">
            <img src={assetUrl("/images/hero-greenhouse.jpg")} alt={t("HomeFieldImages.105")} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 pb-4 pt-20 text-sm font-medium text-white sm:px-7 sm:pb-6">{t("HomeFieldImages.106")}</figcaption>
          </figure>
          <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#d7d4c9] sm:aspect-auto sm:min-h-full">
            <img src={assetUrl("/images/cases/super-roll-trap-effect-orchard.jpg")} alt={t("HomeFieldImages.107")} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 pb-4 pt-20 text-sm font-medium text-white sm:px-6 sm:pb-6">{t("HomeFieldImages.108")}</figcaption>
          </figure>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-ink/15 pt-6 sm:mt-9 sm:grid-cols-4 sm:gap-5 lg:pt-7">
          {strengths.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="flex items-start gap-3">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-forest/65" strokeWidth={1.4} aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold leading-snug text-ink sm:text-base">{title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-ink-soft sm:text-sm">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
