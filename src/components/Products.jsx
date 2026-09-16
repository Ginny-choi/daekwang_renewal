import { ArrowRight } from "lucide-react"
import SectionHeading from "./SectionHeading"
import ProductGraphic from "./ProductGraphic"
import { products } from "@/data/products"

export default function Products() {
  return (
    <section id="products" className="border-b border-line bg-white">
      <div className="mx-auto max-w-content px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading title="주요 제품" />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="flex flex-col">
              <div className="overflow-hidden rounded-xl border border-line">
                <ProductGraphic type={product.graphic} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-ink">{product.title}</h3>
              <p className="mt-3 flex-1 text-lg leading-relaxed text-ink-soft">
                {product.description}
              </p>
              <a
                href={product.href}
                className="mt-5 inline-flex items-center gap-2 text-lg font-semibold text-forest hover:underline"
              >
                제품 상세 보기
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
