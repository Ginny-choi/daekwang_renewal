import { t } from "@/i18n";
import { assetUrl } from "@/lib/urls";
import { usePageState } from "@/i18n/usePageState";
import ProcurementInfo from "./ProcurementInfo";
import Directions from "./Directions";
import { Factory, Leaf, ShieldCheck, CalendarDays } from "lucide-react";
import {
  deliveryRecordsByYear,
  deliveryStats,
  deliverySummary,
  deliveryYears,
} from "@/data/delivery";

const strengths = [
  { icon: CalendarDays, title: t("CompanyPage.017"), text: t("CompanyPage.018") },
  {
    icon: Factory,
    title: t("CompanyPage.019"),
    text: t("CompanyPage.020"),
  },
  {
    icon: Leaf,
    title: t("CompanyPage.021"),
    text: t("CompanyPage.022"),
  },
  {
    icon: ShieldCheck,
    title: t("CompanyPage.023"),
    text: t("CompanyPage.024"),
  },
];

const companyTabs = [
  { id: "profile", label: t("CompanyPage.025") },
  { id: "certificates", label: t("CompanyPage.026") },
  { id: "delivery", label: t("CompanyPage.027") },
  { id: "directions", label: t("CompanyPage.028") },
];

const certificates = [
  {
    title: t("CompanyPage.029"),
    detail: t("CompanyPage.030"),
    src: assetUrl("/images/certificates/patent.png"),
  },
  {
    title: t("CompanyPage.031"),
    detail: t("CompanyPage.032"),
    src: assetUrl("/images/certificates/super-hunter-adhesive-test.png"),
  },
  {
    title: t("CompanyPage.031"),
    detail: t("CompanyPage.033"),
    src: assetUrl("/images/certificates/super-roll-adhesive-test.png"),
  },
  {
    title: t("CompanyPage.031"),
    detail: t("CompanyPage.034"),
    src: assetUrl("/images/certificates/dajaba-roll-test.png"),
  },
  {
    title: t("CompanyPage.031"),
    detail: t("CompanyPage.035"),
    src: assetUrl("/images/certificates/super-hunter-test.png"),
  },
];

function DeliveryTable({ records }) {
  if (!records?.length) {
    return (
      <div className="rounded-xl border border-dashed border-line bg-[#fafaf8] px-5 py-8 text-center">
        <p className="font-semibold text-ink">{t("CompanyPage.036")}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t("CompanyPage.037")}</p>
      </div>
    );
  }

  const half = Math.ceil(records.length / 2);
  const rows = Array.from({ length: half }, (_, index) => [
    records[index],
    records[index + half],
  ]);

  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[650px] border-collapse text-center text-sm sm:text-base">
        <thead className="bg-[#d9e9ec] text-ink">
          <tr>
            <th scope="col" className="border border-line px-4 py-3 font-bold">{t("CompanyPage.038")}</th>
            <th scope="col" className="border border-line px-4 py-3 font-bold">{t("CompanyPage.039")}</th>
            <th scope="col" className="border border-line px-4 py-3 font-bold">{t("CompanyPage.038")}</th>
            <th scope="col" className="border border-line px-4 py-3 font-bold">{t("CompanyPage.039")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([left, right], index) => (
            <tr
              key={`${left.recipient}-${left.date}-${index}`}
              className="odd:bg-white even:bg-[#fbfbf9]"
            >
              <td className="border border-line px-3 py-2.5 font-semibold text-ink-soft">
                {left.recipient}
              </td>
              <td className="border border-line px-3 py-2.5 font-bold tabular-nums text-ink-soft">
                {left.date}
              </td>
              <td className="border border-line px-3 py-2.5 font-semibold text-ink-soft">
                {right?.recipient ?? ""}
              </td>
              <td className="border border-line px-3 py-2.5 font-bold tabular-nums text-ink-soft">
                {right?.date ?? ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DeliveryPanel() {
  const [year, setYear] = usePageState("year", String(deliveryYears[0]), deliveryYears.map(String));
  const records = deliveryRecordsByYear[year];

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        {deliveryStats.map((stat) => (
          <div key={stat.id} className="rounded-xl bg-[#f7f7f3] p-4 sm:p-5">
            <p className="text-sm text-ink-soft">{stat.label}</p>
            <p className="mt-1 text-xl font-bold text-ink sm:text-2xl">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <label
          htmlFor="delivery-year"
          className="text-base font-bold text-ink sm:text-lg"
        >{t("CompanyPage.040")}</label>
        <select
          id="delivery-year"
          value={year}
          onChange={(event) => setYear(event.target.value)}
          className="min-h-12 min-w-52 cursor-pointer rounded-lg border-2 border-[#767b6c] bg-white px-4 py-2 text-base font-semibold text-ink shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          {deliveryYears.map((item) => (
            <option key={item} value={item}>
              {item}{t("CompanyPage.041")}</option>
          ))}
        </select>
        {records?.length > 0 && (
          <span className="text-base text-ink-soft">{t("CompanyPage.042")}{records.length}{t("CompanyPage.043")}</span>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-bold text-ink">{year}{t("CompanyPage.044")}</h3>
        {records?.length > 0 && (
          <span className="text-sm font-semibold text-ink-soft">{t("CompanyPage.045")}{records.length}{t("CompanyPage.043")}</span>
        )}
      </div>
      <div className="mt-4">
        <DeliveryTable records={records} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{t("CompanyPage.046")}</p>
    </div>
  );
}

export default function CompanyPage() {
  const [activeTab, setActiveTab] = usePageState("tab", "profile", companyTabs.map(tab => tab.id));

  return (
    <main className="bg-white pb-20">
      <section className="relative isolate flex min-h-[360px] items-end overflow-hidden bg-forest-deep sm:min-h-[430px]">
        <img
          src={assetUrl("/images/company/forest-environment.png")}
          alt={t("CompanyPage.047")}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="mx-auto w-full max-w-content px-5 pb-10 pt-24 lg:px-8 lg:pb-14">
          <p className="text-sm font-semibold tracking-[0.16em] text-white/75">
            ABOUT DAEKWANG
          </p>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{t("CompanyPage.025")}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{t("CompanyPage.048")}</p>
        </div>
      </section>
      <div className="sticky top-20 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div
          role="tablist"
          aria-label={t("CompanyPage.049")}
          className="mx-auto flex max-w-content gap-6 overflow-x-auto px-5 lg:px-8"
        >
          {companyTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 border-b-2 px-1 py-4 text-sm font-semibold transition-colors sm:text-base ${activeTab === tab.id ? "border-forest text-forest" : "border-transparent text-ink-soft hover:text-forest"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {activeTab === "profile" && (
        <section className="mx-auto max-w-content px-5 py-12 lg:px-8 lg:py-16">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t("CompanyPage.050")}</h2>
          <div className="mt-6 max-w-4xl space-y-5 text-base leading-loose text-ink-soft sm:text-lg">
            <p>{t("CompanyPage.051")}</p>
            <p>{t("CompanyPage.052")}</p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-line bg-[#fafaf8] p-5 sm:p-6"
              >
                <Icon className="h-6 w-6 text-forest" aria-hidden="true" />
                <h3 className="mt-4 font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
      {activeTab === "directions" && <Directions />}
      {activeTab === "certificates" && (
        <section className="mx-auto max-w-content px-5 py-12 lg:px-8 lg:py-16">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t("CompanyPage.053")}</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate) => (
              <article
                key={certificate.src}
                className="overflow-hidden rounded-2xl border border-line bg-[#fafaf8] p-4"
              >
                <div className="flex aspect-[2/3] items-center justify-center overflow-hidden rounded-xl bg-white">
                  <img
                    src={certificate.src}
                    alt={`${certificate.title} ${certificate.detail}`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="mt-4 font-bold text-ink">{certificate.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">
                  {certificate.detail}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
      {activeTab === "delivery" && (
        <section className="mx-auto max-w-content px-5 py-12 lg:px-8 lg:py-16">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t("CompanyPage.054")}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {deliverySummary.note}{t("CompanyPage.055")}</p>
          <div className="mt-7">
            <ProcurementInfo />
          </div>
          <div className="mt-10">
            <DeliveryPanel />
          </div>
        </section>
      )}
    </main>
  );
}
