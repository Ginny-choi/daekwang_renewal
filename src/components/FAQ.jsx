import { t } from "@/i18n";
import { useState } from "react"
import { Plus } from "lucide-react"
import { site } from "@/data/site"

const questions = [
  {
    question: t("FAQ.068"),
    answer: t("FAQ.069"),
  },
  {
    question: t("FAQ.070"),
    answer: t("FAQ.071"),
  },
  {
    question: t("FAQ.072"),
    answer: t("FAQ.073"),
  },
  {
    question: t("FAQ.074"),
    answer: t("FAQ.075"),
  },
  {
    question: t("FAQ.076"),
    answer: t("FAQ.077"),
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-content gap-10 px-5 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink lg:text-4xl">{t("FAQ.078")}</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft lg:text-base">{t("FAQ.079")}</p>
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
                      <a href={site.phoneHref} tabIndex={isOpen ? 0 : -1} className="ml-1 font-semibold text-forest hover:underline">{t("FAQ.080")}</a>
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
