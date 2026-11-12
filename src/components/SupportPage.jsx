import { t } from "@/i18n";
import ContactCTA from "./ContactCTA"
import FAQ from "./FAQ"

export default function SupportPage() {
  return (
    <main className="bg-white pt-10 sm:pt-14">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">CUSTOMER CENTER</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t("SupportPage.210")}</h1>
        <p className="mt-3 text-sm text-ink-soft sm:text-base">{t("SupportPage.211")}</p>
      </div>
      <FAQ />
      <ContactCTA />
    </main>
  )
}
