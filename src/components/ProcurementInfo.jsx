import { procurement } from "@/data/procurement"

export default function ProcurementInfo() {
  return <div className="space-y-8">
    <div>
      <h2 className="text-2xl font-bold text-ink">나라장터 종합쇼핑몰 등록 제품</h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">자료 확인일 {procurement.verifiedAt} 기준 · 계약종료일은 제공 자료 기준입니다.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {procurement.products.map((product) => <article key={product.identifier} className="rounded-xl border border-line bg-[#fafaf8] p-5">
          <h3 className="text-lg font-bold text-ink">{product.name}</h3>
          <dl className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
            <div><dt className="inline font-semibold">규격 · </dt><dd className="inline">{product.specification}</dd></div>
            <div><dt className="inline font-semibold">물품식별번호 · </dt><dd className="inline">{product.identifier}</dd></div>
            <div><dt className="inline font-semibold">계약 · </dt><dd className="inline">{procurement.contractType}</dd></div>
            <div><dt className="inline font-semibold">계약종료일 · </dt><dd className="inline">{procurement.contractEnd}</dd></div>
          </dl>
        </article>)}
      </div>
    </div>
    <article className="rounded-xl border border-line p-5">
      <h3 className="text-xl font-bold text-ink">공공 납품요구 기록</h3>
      <p className="mt-3 leading-relaxed text-ink-soft">수요기관 · {procurement.delivery.recipient}<br />계약자 · {procurement.delivery.contractor}</p>
      <p className="mt-2 text-sm text-ink-soft">제공된 나라장터 납품요구정보 화면 기준</p>
    </article>
    <div>
      <h3 className="text-xl font-bold text-ink">{procurement.evaluation.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">제공 화면의 전체 평가목록은 {procurement.evaluation.totalListed}건이며, 화면에서 확인된 연도별 등급은 아래와 같습니다.</p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-left text-sm sm:text-base">
          <thead className="bg-[#f7f7f3]"><tr>{["기준연도", "평가 회차", "등급"].map((label) => <th key={label} scope="col" className="px-4 py-3 text-ink">{label}</th>)}</tr></thead>
          <tbody>{procurement.evaluation.periods.map((period) => <tr key={period.year} className="border-t border-line text-ink-soft"><th scope="row" className="px-4 py-3 font-medium">{period.year}</th><td className="px-4 py-3">{period.rounds}</td><td className="px-4 py-3 font-semibold">{period.grade}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  </div>
}
