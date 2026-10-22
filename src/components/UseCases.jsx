import { ArrowRight } from "lucide-react"
import { fields } from "@/data/fields"
import PhotoPlaceholder from "./PhotoPlaceholder"

export default function UseCases() {
  return (
    <section id="fields" className="bg-[#f2f0e9] py-16 lg:py-24">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">USE LOCATIONS</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink lg:text-4xl">제품이 사용되는 장소</h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-ink-soft lg:text-base">
            공공기관은 산림 방제 제품을 구매하는 고객입니다. 아래에는 실제 제품을 사용하는 장소를 배치합니다.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {fields.map((field) => {
            const layoutClass = field.id === "forest"
              ? "lg:col-span-7"
              : field.id === "greenhouse"
                ? "lg:col-span-5"
                : "lg:col-span-4"

            return (
              <article key={field.id} className={`group overflow-hidden rounded-2xl bg-white ${layoutClass}`}>
                <div className="overflow-hidden">
                  {field.image ? (
                    <img
                      src={field.image}
                      alt={field.imageAlt}
                      className="aspect-[4/3] w-full scale-[1.24] object-cover transition-transform duration-500 group-hover:scale-[1.3]"
                    />
                  ) : (
                    <PhotoPlaceholder label="현장 사진 추가 자리" />
                  )}
                </div>
                <div className="flex items-start justify-between gap-4 p-5 lg:p-6">
                  <div>
                    <h3 className="text-lg font-bold text-ink lg:text-xl">{field.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{field.description}</p>
                  </div>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col gap-2 rounded-xl border border-forest/15 bg-white/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-sm font-semibold text-forest">구매 주체 · 지자체 및 공공기관</p>
          <p className="text-sm text-ink-soft">사용 장소 · 산림 방제 현장</p>
        </div>
      </div>
    </section>
  )
}
