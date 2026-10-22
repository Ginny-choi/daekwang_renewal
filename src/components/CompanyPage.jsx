import { useState } from "react"
import { Factory, Leaf, ShieldCheck } from "lucide-react"
import { deliveryRecordsByYear, deliveryStats, deliverySummary, deliveryYears } from "@/data/delivery"

const strengths = [
  { icon: Factory, title: "제품 제조·공급", text: "포충기와 끈끈이 롤트랩을 만듭니다." },
  { icon: Leaf, title: "다양한 적용 현장", text: "산림·과수원·시설재배 환경을 위한 제품을 공급합니다." },
  { icon: ShieldCheck, title: "현장 중심", text: "사용 환경과 제품 특성에 맞춰 제품 정보를 안내합니다." },
]

const companyTabs = [
  { id: "profile", label: "회사소개" },
  { id: "certificates", label: "인증서" },
  { id: "delivery", label: "납품실적" },
]

const certificates = [
  { title: "특허증", detail: "제10-0992175호", src: "/images/certificates/patent.png" },
  { title: "시험성적서", detail: "끈끈이 원액 · 슈퍼헌터", src: "/images/certificates/super-hunter-adhesive-test.png" },
  { title: "시험성적서", detail: "끈끈이용 점착제 · 슈퍼롤트랩", src: "/images/certificates/super-roll-adhesive-test.png" },
  { title: "시험성적서", detail: "다자바롤트랩", src: "/images/certificates/dajaba-roll-test.png" },
  { title: "시험성적서", detail: "슈퍼헌터", src: "/images/certificates/super-hunter-test.png" },
]

function DeliveryTable({ records }) {
  if (!records?.length) {
    return (
      <div className="rounded-xl border border-dashed border-line bg-[#fafaf8] px-5 py-8 text-center">
        <p className="font-semibold text-ink">이 연도의 세부 납품 내역은 아직 없습니다.</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">연도별 수주처와 납품일 원본을 받으면 이 표에 추가할 수 있습니다.</p>
      </div>
    )
  }

  const half = Math.ceil(records.length / 2)
  const rows = Array.from({ length: half }, (_, index) => [records[index], records[index + half]])

  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[650px] border-collapse text-center text-sm sm:text-base">
        <thead className="bg-[#d9e9ec] text-ink">
          <tr>
            <th scope="col" className="border border-line px-4 py-3 font-bold">수주처</th>
            <th scope="col" className="border border-line px-4 py-3 font-bold">납품일</th>
            <th scope="col" className="border border-line px-4 py-3 font-bold">수주처</th>
            <th scope="col" className="border border-line px-4 py-3 font-bold">납품일</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([left, right]) => (
            <tr key={left.recipient} className="odd:bg-white even:bg-[#fbfbf9]">
              <td className="border border-line px-3 py-2.5 font-semibold text-ink-soft">{left.recipient}</td>
              <td className="border border-line px-3 py-2.5 font-bold tabular-nums text-ink-soft">{left.date}</td>
              <td className="border border-line px-3 py-2.5 font-semibold text-ink-soft">{right?.recipient ?? ""}</td>
              <td className="border border-line px-3 py-2.5 font-bold tabular-nums text-ink-soft">{right?.date ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DeliveryPanel() {
  const [year, setYear] = useState(2010)
  const records = deliveryRecordsByYear[year]

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        {deliveryStats.map((stat) => (
          <div key={stat.id} className="rounded-xl bg-[#f7f7f3] p-4 sm:p-5">
            <p className="text-sm text-ink-soft">{stat.label}</p>
            <p className="mt-1 text-xl font-bold text-ink sm:text-2xl">{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 border-b border-line">
        <div role="tablist" aria-label="납품 연도 선택" className="flex gap-2 overflow-x-auto pb-2">
          {deliveryYears.map((item) => (
            <button key={item} type="button" role="tab" aria-selected={year === item} onClick={() => setYear(item)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${year === item ? "bg-forest text-white" : "bg-[#f2f3ee] text-ink-soft hover:bg-[#e7eadf] hover:text-forest"}`}>
              {item}년
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-bold text-ink">{year}년 조달청 납품실적</h3>
        {records?.length > 0 && <span className="text-sm font-semibold text-ink-soft">총 {records.length}건</span>}
      </div>
      <div className="mt-4"><DeliveryTable records={records} /></div>
      {year === 2010 && <p className="mt-4 text-sm leading-relaxed text-ink-soft">* 제공된 표 이미지의 2010년 수주처와 납품일을 옮겼습니다. 기존 자료에는 산림조합·시청·구청 등 관공서 100여 곳 납품이라고 기재되어 있습니다.</p>}
      <p className="mt-3 text-xs leading-relaxed text-ink-soft">2013–2026년은 총 560건·수요기관 152곳 집계가 확인되며, 개별 연도별 수주처 및 납품일 자료는 추가 확인이 필요합니다.</p>
    </div>
  )
}

export default function CompanyPage() {
  const [activeTab, setActiveTab] = useState("profile")

  return (
    <main className="bg-white pb-20">
      <section className="relative isolate flex min-h-[360px] items-end overflow-hidden bg-forest-deep sm:min-h-[430px]">
        <img src="/images/hero-greenhouse.jpg" alt="온실에서 사용하는 노란 점착 롤트랩" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="mx-auto w-full max-w-content px-5 pb-10 pt-24 lg:px-8 lg:pb-14">
          <p className="text-sm font-semibold tracking-[0.16em] text-white/75">ABOUT DAEKWANG</p>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">회사소개</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">대광산업은 포충기와 끈끈이 방제 제품을 제조·공급하며, 산림과 농업 현장에 필요한 제품을 제공합니다.</p>
        </div>
      </section>
      <div className="sticky top-20 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div role="tablist" aria-label="회사 정보" className="mx-auto flex max-w-content gap-6 overflow-x-auto px-5 lg:px-8">
          {companyTabs.map((tab) => (
            <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} onClick={() => setActiveTab(tab.id)} className={`shrink-0 border-b-2 px-1 py-4 text-sm font-semibold transition-colors sm:text-base ${activeTab === tab.id ? "border-forest text-forest" : "border-transparent text-ink-soft hover:text-forest"}`}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {activeTab === "profile" && <section className="mx-auto max-w-content px-5 py-12 lg:px-8 lg:py-16">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">현장에 필요한 방제 제품</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {strengths.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-line bg-[#fafaf8] p-5 sm:p-6"><Icon className="h-6 w-6 text-forest" aria-hidden="true" /><h3 className="mt-4 font-bold text-ink">{title}</h3><p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p></article>)}
        </div>
        <div className="mt-7 overflow-hidden rounded-2xl"><img src="/images/cases/super-roll-trap-forest.jpg" alt="산림 현장 나무에 설치된 슈퍼롤트랩" className="max-h-[430px] w-full object-cover object-center" /></div>
      </section>}
      {activeTab === "certificates" && <section className="mx-auto max-w-content px-5 py-12 lg:px-8 lg:py-16">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">보유 인증서 및 시험성적서</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">대광산업 폴더에 보관된 인증서 이미지를 항목별로 정리했습니다.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate) => <a key={certificate.src} href={certificate.src} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-2xl border border-line bg-[#fafaf8] p-4 transition-shadow hover:shadow-lg"><div className="flex aspect-[2/3] items-center justify-center overflow-hidden rounded-xl bg-white"><img src={certificate.src} alt={`${certificate.title} ${certificate.detail}`} className="h-full w-full object-contain" /></div><h3 className="mt-4 font-bold text-ink">{certificate.title}</h3><p className="mt-1 text-sm text-ink-soft">{certificate.detail}</p></a>)}
        </div>
      </section>}
      {activeTab === "delivery" && <section className="mx-auto max-w-content px-5 py-12 lg:px-8 lg:py-16">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">조달청 납품실적</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{deliverySummary.note} · 연도를 선택해 수요처와 납품일을 확인할 수 있습니다.</p>
        <div className="mt-7"><DeliveryPanel /></div>
      </section>}
    </main>
  )
}
