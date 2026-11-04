import ProcurementInfo from "./ProcurementInfo";
import Directions from "./Directions";
import { useState } from "react";
import { Factory, Leaf, ShieldCheck, CalendarDays } from "lucide-react";
import {
  deliveryRecordsByYear,
  deliveryStats,
  deliverySummary,
  deliveryYears,
} from "@/data/delivery";

const strengths = [
  { icon: CalendarDays, title: "1990년부터 운영", text: "현장과 함께 쌓아 온 제조 경험" },
  {
    icon: Factory,
    title: "제품 제조·공급",
    text: "자체 제품 제조와 OEM 생산을 진행합니다.",
  },
  {
    icon: Leaf,
    title: "다양한 적용 현장",
    text: "산림·과수원·시설재배 환경을 위한 제품을 공급합니다.",
  },
  {
    icon: ShieldCheck,
    title: "자체 개발 접착 기술",
    text: "특허 등록번호 제10-0992175호",
  },
];

const companyTabs = [
  { id: "profile", label: "회사소개" },
  { id: "certificates", label: "인증서" },
  { id: "delivery", label: "납품실적" },
  { id: "directions", label: "오시는 길" },
];

const certificates = [
  {
    title: "특허증",
    detail: "제10-0992175호",
    src: "/images/certificates/patent.png",
  },
  {
    title: "시험성적서",
    detail: "끈끈이 원액 · 슈퍼헌터",
    src: "/images/certificates/super-hunter-adhesive-test.png",
  },
  {
    title: "시험성적서",
    detail: "끈끈이용 점착제 · 슈퍼롤트랩",
    src: "/images/certificates/super-roll-adhesive-test.png",
  },
  {
    title: "시험성적서",
    detail: "다자바롤트랩",
    src: "/images/certificates/dajaba-roll-test.png",
  },
  {
    title: "시험성적서",
    detail: "슈퍼헌터",
    src: "/images/certificates/super-hunter-test.png",
  },
];

function DeliveryTable({ records }) {
  if (!records?.length) {
    return (
      <div className="rounded-xl border border-dashed border-line bg-[#fafaf8] px-5 py-8 text-center">
        <p className="font-semibold text-ink">
          이 연도의 세부 납품 내역은 아직 없습니다.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          연도별 수주처와 납품일 원본을 받으면 이 표에 추가할 수 있습니다.
        </p>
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
            <th scope="col" className="border border-line px-4 py-3 font-bold">
              수요기관
            </th>
            <th scope="col" className="border border-line px-4 py-3 font-bold">
              납품요구일자
            </th>
            <th scope="col" className="border border-line px-4 py-3 font-bold">
              수요기관
            </th>
            <th scope="col" className="border border-line px-4 py-3 font-bold">
              납품요구일자
            </th>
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
  const [year, setYear] = useState(deliveryYears[0]);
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
        >
          납품 연도 선택
        </label>
        <select
          id="delivery-year"
          value={year}
          onChange={(event) => setYear(Number(event.target.value))}
          className="min-h-12 min-w-52 cursor-pointer rounded-lg border-2 border-[#767b6c] bg-white px-4 py-2 text-base font-semibold text-ink shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          {deliveryYears.map((item) => (
            <option key={item} value={item}>
              {item}년
            </option>
          ))}
        </select>
        {records?.length > 0 && (
          <span className="text-base text-ink-soft">
            이 연도 납품요구 {records.length}건
          </span>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-bold text-ink">{year}년 조달청 납품실적</h3>
        {records?.length > 0 && (
          <span className="text-sm font-semibold text-ink-soft">
            총 {records.length}건
          </span>
        )}
      </div>
      <div className="mt-4">
        <DeliveryTable records={records} />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        * 제공된 조달청 자료의 수요기관과 납품요구일자를 연도별로 정리했습니다.
      </p>
    </div>
  );
}

export default function CompanyPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <main className="bg-white pb-20">
      <section className="relative isolate flex min-h-[360px] items-end overflow-hidden bg-forest-deep sm:min-h-[430px]">
        <img
          src="/images/company/forest-environment.png"
          alt="햇살이 비치는 푸른 참나무 숲"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="mx-auto w-full max-w-content px-5 pb-10 pt-24 lg:px-8 lg:pb-14">
          <p className="text-sm font-semibold tracking-[0.16em] text-white/75">
            ABOUT DAEKWANG
          </p>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            회사소개
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            자연을 생각하는 기술로 산림과 농업 현장을 함께 지킵니다.
          </p>
        </div>
      </section>
      <div className="sticky top-20 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div
          role="tablist"
          aria-label="회사 정보"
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
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            자연을 생각하는 기업, 대광산업
          </h2>
          <div className="mt-6 max-w-4xl space-y-5 text-base leading-loose text-ink-soft sm:text-lg">
            <p>대광산업은 1990년부터 운영해 온 포충기·끈끈이 롤트랩 제조 기업입니다. 자체 개발 접착 기술을 바탕으로 자체 제품 제조와 OEM 생산을 진행합니다.</p>
            <p>특허 등록번호 제10-0992175호를 보유하고 있으며, 산림·과수원·시설재배 등 다양한 현장을 위한 방제 제품을 공급합니다.</p>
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
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            보유 인증서 및 시험성적서
          </h2>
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
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            조달청 납품실적
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {deliverySummary.note} · 연도를 선택해 수요기관과 납품요구일자를
            확인할 수 있습니다.
          </p>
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
