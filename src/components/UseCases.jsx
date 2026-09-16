import { ArrowRight } from "lucide-react"
import SectionHeading from "./SectionHeading"
import { fields } from "@/data/fields"

export default function UseCases() {
  return (
    <section id="fields" className="border-b border-line bg-white">
      <div className="mx-auto max-w-content px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading title="어디에 사용하시나요?" />

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {fields.map((field) => (
            <a
              key={field.id}
              href={field.href}
              className="group flex flex-col justify-between bg-white p-8 transition-colors hover:bg-forest/5 lg:p-10"
            >
              <div>
                <h3 className="text-2xl font-bold text-ink lg:text-3xl">{field.title}</h3>
                <p className="mt-3 text-lg text-ink-soft">{field.description}</p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-lg font-semibold text-forest">
                제품 보기
                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
