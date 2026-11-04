import ProcurementInfo from "./ProcurementInfo"
import { ArrowRight } from "lucide-react"
import { products } from "@/data/products"

export default function ProductListing() {
  return (
    <main className="min-h-[65vh] bg-[#f8f8f5] pb-20">
      <div className="bg-white">
        <div className="mx-auto max-w-content px-5 py-12 lg:px-8 lg:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">PRODUCTS</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink lg:text-5xl">제품소개</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft lg:text-lg">
            대광산업의 제품을 살펴보고 제품별 사용 안내와 적용 정보를 확인하세요.
          </p>
        </div>
      </div>
      <div className="mx-auto grid max-w-content grid-cols-1 gap-5 px-5 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:px-8 lg:py-14">
        {products.map((product, index) => (
          <a key={product.id} href={`/products/${product.id}`} className="group overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg focus-visible:outline-offset-4">
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-white">
              {product.image ? (
                <img src={product.image} alt={product.title} className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.04]" />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-[#f4f3ec] to-[#eae9df] p-6 text-center">
                  <span className="text-xs font-semibold tracking-[0.18em] text-forest/70">DAEKWANG · {String(index + 1).padStart(2, "0")}</span>
                  <span className="mt-3 text-2xl font-bold text-ink/80">{product.title}</span>
                  <span className="mt-2 text-sm text-ink-soft">제품 사진 준비 중</span>
                </div>
              )}
            </div>
            <div className="p-5 lg:p-6">
              <p className="text-xs font-semibold tracking-wide text-forest">{product.category}</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-ink">{product.title}</h2>
                <ArrowRight className="h-5 w-5 shrink-0 text-forest transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
              <p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-ink-soft">{product.description}</p>
              <span className="mt-5 inline-flex text-sm font-semibold text-forest">제품 상세 보기</span>
            </div>
          </a>
        ))}
      </div>
      <section className="mx-auto max-w-content px-5 lg:px-8"><ProcurementInfo /></section>
    </main>
  )
}
