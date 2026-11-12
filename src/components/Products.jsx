import { localePath, t } from "@/i18n";
import { ArrowRight } from "lucide-react"
import { products } from "@/data/products"

export default function Products() {
  return (
    <section id="products" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">PRODUCTS</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink lg:text-4xl">{t("Products.208")}</h2>
          </div>
          <a href={localePath("/products")} className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline">{t("Products.209")}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <a key={product.id} href={localePath(`/products/${product.id}`)} className="group flex min-h-36 items-center justify-between gap-4 rounded-2xl border border-line bg-[#f8f7f2] p-5 transition-colors hover:border-forest/40 hover:bg-[#f1f3eb] lg:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-forest">{product.category}</p>
                <h3 className="mt-2 text-xl font-bold text-ink">{product.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{product.description}</p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-forest transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
