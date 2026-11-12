import { t } from "@/i18n";
import { ArrowUpRight, Phone } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/data/site"

export default function ContactCTA() {
  return (
    <section id="contact" className="bg-[#f2f0e9] py-14 lg:py-20">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">CONTACT</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink lg:text-3xl">{t("ContactCTA.056")}</h2>
          <p className="mt-2 text-sm text-ink-soft lg:text-base">{t("ContactCTA.057")}</p>
        </div>
        <a href={site.phoneHref} className={buttonVariants({ variant: "primary", size: "lg", className: "shrink-0" })}>
          <Phone className="h-4 w-4" aria-hidden="true" />
          {site.phoneLabel}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
