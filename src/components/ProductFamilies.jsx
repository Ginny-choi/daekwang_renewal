import { ArrowRight } from "lucide-react"

const groups = [
  {
    id: "roll",
    number: "01",
    title: "끈끈이 롤트랩",
    description: "슈퍼롤트랩과 다자바롤트랩으로 수목 해충을 관리합니다.",
    image: "/images/products/super-roll-trap.jpg",
    imageAlt: "슈퍼롤트랩 제품 롤",
  },
  {
    id: "device",
    number: "02",
    title: "유인·점착 제품",
    description: "알집 코팅제와 점착 트랩 등 현장에 맞는 제품을 소개합니다.",
    image: "/images/products/fly-hunter.jpg",
    imageAlt: "바퀴파리 사냥꾼 점착 트랩 제품",
  },
]

export default function ProductFamilies() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="mb-7 sm:mb-9">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">PRODUCT FAMILIES</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">대광산업의 제품군</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((group) => (
            <a key={group.id} href="/products" className="group grid grid-cols-[120px_1fr] items-center gap-4 overflow-hidden rounded-2xl border border-line bg-[#f8f8f4] p-4 transition-colors hover:border-forest/40 sm:grid-cols-[180px_1fr] sm:gap-6 sm:p-6">
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-white p-3 sm:p-4">
                <img src={group.image} alt={group.imageAlt} className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-forest">{group.number} / DAEKWANG</p>
                <h3 className="mt-2 text-lg font-bold text-ink sm:text-xl">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{group.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest">제품 살펴보기 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
