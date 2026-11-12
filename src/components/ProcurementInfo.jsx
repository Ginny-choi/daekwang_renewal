import { t } from "@/i18n";
import { procurement } from "@/data/procurement";

export default function ProcurementInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-ink">{t("ProcurementInfo.176")}</h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {procurement.products.map((product) => (
            <article
              key={product.identifier}
              className="rounded-xl border border-line bg-[#fafaf8] p-5"
            >
              <h3 className="text-lg font-bold text-ink">{product.name}</h3>
              <dl className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
                <div>
                  <dt className="inline font-semibold">{t("ProcurementInfo.177")}</dt>
                  <dd className="inline">{product.specification}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">{t("ProcurementInfo.178")}</dt>
                  <dd className="inline">{product.identifier}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">{t("ProcurementInfo.179")}</dt>
                  <dd className="inline">{procurement.contractType}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">{t("ProcurementInfo.180")}</dt>
                  <dd className="inline">{procurement.contractEnd}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-ink">
          {procurement.evaluation.title}
        </h3>

        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-[#f7f7f3]">
              <tr>
                {[t("ProcurementInfo.181"), t("ProcurementInfo.182"), t("ProcurementInfo.183")].map((label) => (
                  <th key={label} scope="col" className="px-4 py-3 text-ink">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {procurement.evaluation.periods.map((period) => (
                <tr
                  key={period.year}
                  className="border-t border-line text-ink-soft"
                >
                  <th scope="row" className="px-4 py-3 font-medium">
                    {period.year}
                  </th>
                  <td className="px-4 py-3">{period.rounds}</td>
                  <td className="px-4 py-3 font-semibold">{period.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
