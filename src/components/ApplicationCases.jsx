import { ArrowUpRight } from "lucide-react"
import { deliveryStats } from "@/data/delivery"
import PhotoPlaceholder from "./PhotoPlaceholder"

const cases = [
  {
    id: "greenhouse",
    title: "시설재배 온실",
    caption: "점착 롤트랩 활용 사진",
    image: "/images/hero-main-2.jpg",
    alt: "작물 사이에 설치된 노란 점착 롤트랩",
  },
  { id: "forest", title: "산림 방제 현장", caption: "현장 사진 추가 자리" },
  { id: "delivery", title: "공공기관 납품 사례", caption: "납품 사진 추가 자리" },
]

export default function ApplicationCases() {
  return (
    <section id="delivery" className="bg-[#f7f6f1] py-16 lg:py-24">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">FIELD & DELIVERY</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink lg:text-4xl">적용 현장과 납품 사례</h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-ink-soft lg:text-base">
            현장 사진과 납품 사례를 나란히 보여줄 수 있도록 갤러리 형태로 구성했습니다.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {cases.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-2xl bg-white">
              {item.image ? (
                <img src={item.image} alt={item.alt} className="aspect-[4/3] w-full scale-[1.22] object-cover" />
              ) : (
                <PhotoPlaceholder label={item.caption} />
              )}
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <h3 className="font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs text-ink-soft">{item.caption}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 rounded-2xl bg-forest-deep px-6 py-7 text-white sm:grid-cols-3 sm:px-8 lg:px-10">
          {deliveryStats.map((stat) => (
            <div key={stat.id} className="border-t border-white/25 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0 first:sm:border-l-0 first:sm:pl-0">
              <p className="text-sm text-white/70">{stat.label}</p>
              <p className="mt-1 text-2xl font-bold lg:text-3xl">{stat.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">
          지자체·공공기관은 구매 주체이며, 이곳의 납품 실적은 확인된 집계 정보만 표시합니다. 개별 현장 이미지는 자료 확보 후 추가합니다.
        </p>
      </div>
    </section>
  )
}
