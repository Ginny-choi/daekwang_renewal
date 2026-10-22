import { useState } from "react"
import { Plus } from "lucide-react"
import { site } from "@/data/site"

const questions = [
  {
    question: "슈퍼롤트랩은 어떤 해충에 사용할 수 있나요?",
    answer: "기존 자료에는 산림 해충과 과수나무 유해해충을 대상으로 소개되어 있습니다. 상세 대상은 수종과 현장에 따라 확인해 주세요.",
  },
  {
    question: "롤트랩은 어떻게 설치하나요?",
    answer: "슈퍼롤트랩 자료에는 나무 밑동에서 약 50~100cm 높이에 설치하는 방법이 안내되어 있습니다. 설치 시기와 방법은 수종·지역·현장 지침에 따라 확인해 주세요.",
  },
  {
    question: "실외에서도 사용할 수 있나요?",
    answer: "제공된 슈퍼롤트랩 자료에는 산림과 복숭아·사과 과수원 설치 사례가 있습니다. 다른 제품은 제품별 상세 안내를 확인해 주세요.",
  },
  {
    question: "다자바롤트랩과 슈퍼롤트랩의 차이는 무엇인가요?",
    answer: "현재 제공된 자료에는 두 제품의 비교 규격과 사용 환경이 없습니다. 정확한 제품 선택은 대광산업으로 문의해 주세요.",
  },
  {
    question: "롤트랩은 얼마나 자주 교체해야 하나요?",
    answer: "제품별 교체 주기는 제공된 자료에서 확인되지 않습니다. 설치 환경과 제품 상태에 따른 안내는 전화로 문의해 주세요.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-content gap-10 px-5 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink lg:text-4xl">자주 묻는 질문</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft lg:text-base">제품 사용과 구매 정보를 확인해 보세요.</p>
          <a href={site.phoneHref} className="mt-5 inline-flex text-sm font-semibold text-forest hover:underline">
            {site.phoneLabel} <span className="ml-2" aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="border-t border-line">
          {questions.map((item, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-answer-${index}`
            return (
              <article key={item.question} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left text-base font-semibold text-ink sm:py-6 sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f2f0e9] text-forest">
                      <Plus className={`h-4 w-4 transition-transform duration-300 ease-out ${isOpen ? "rotate-45" : "rotate-0"}`} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={!isOpen} data-open={isOpen} className="faq-panel">
                  <div className="faq-panel-inner">
                    <p className="max-w-3xl pb-6 pr-10 text-sm leading-relaxed text-ink-soft sm:text-base">
                      {item.answer}
                      <a href={site.phoneHref} tabIndex={isOpen ? 0 : -1} className="ml-1 font-semibold text-forest hover:underline">전화 문의</a>
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
