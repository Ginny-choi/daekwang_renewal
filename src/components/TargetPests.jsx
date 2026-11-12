import { t } from "@/i18n";
import PhotoPlaceholder from "./PhotoPlaceholder"

const pestGroups = [
  { id: "forest", title: t("TargetPests.212") },
  { id: "agriculture", title: t("TargetPests.213") },
  { id: "greenhouse", title: t("TargetPests.214") },
  { id: "site", title: t("TargetPests.215") },
]

export default function TargetPests() {
  return (
    <section id="pests" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">TARGET PESTS</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink lg:text-4xl">{t("TargetPests.216")}</h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-soft lg:text-base">{t("TargetPests.217")}</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {pestGroups.map((group) => (
            <article key={group.id} className="overflow-hidden rounded-2xl border border-line bg-[#f8f7f2]">
              <PhotoPlaceholder label={t("TargetPests.218")} className="aspect-[4/3]" />
              <div className="flex items-center justify-between px-4 py-3 sm:px-5">
                <h3 className="text-sm font-semibold text-ink sm:text-base">{group.title}</h3>
                <span className="text-xs text-ink-soft">{t("TargetPests.219")}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
