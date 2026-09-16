import SectionHeading from "./SectionHeading"
import { companyFacts } from "@/data/delivery"

export default function WhyDaekwang() {
  return (
    <section id="about" className="border-b border-line bg-white">
      <div className="mx-auto max-w-content px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading title="왜 대광산업 제품인가" />

        {/* 카드 장식이 아닌 가로 3단 기업 정보 레이아웃 */}
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {companyFacts.map((fact, i) => (
            <div key={fact.id} className="border-t-2 border-forest pt-6">
              <p className="text-sm font-semibold text-forest">0{i + 1}</p>
              <h3 className="mt-3 text-xl font-bold text-ink lg:text-2xl">{fact.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">{fact.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
