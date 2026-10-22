import { useState } from "react"
import { ArrowLeft, Check, PackageCheck } from "lucide-react"
import { deliveryStats } from "@/data/delivery"
import { productTabs } from "@/data/products"
import { site } from "@/data/site"

function ProductVisual({ product }) {
  if (product.image) return <img src={product.image} alt={product.title} className="max-h-[430px] w-full object-contain" />
  return (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-[#f1f1eb] text-center">
      <span className="text-xs font-semibold tracking-[0.18em] text-forest/70">DAEKWANG INDUSTRIAL</span>
      <span className="mt-3 text-3xl font-bold text-ink/80">{product.title}</span>
      <span className="mt-2 text-sm text-ink-soft">제품 사진 준비 중</span>
    </div>
  )
}

export default function ProductDetail({ product }) {
  const [activeTab, setActiveTab] = useState("intro")
  const tabs = product.delivery ? productTabs : productTabs.filter((tab) => tab.id !== "delivery")

  return (
    <main className="min-h-[65vh] bg-white pb-20">
      <div className="mx-auto max-w-content px-5 pt-7 lg:px-8">
        <a href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-forest">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> 제품 목록
        </a>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div className="overflow-hidden rounded-2xl bg-white p-5 sm:p-8">
            <ProductVisual product={product} />
          </div>
          <div className="py-2">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">{product.category}</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink lg:text-5xl">{product.title}</h1>
            <p className="mt-5 text-lg font-semibold text-forest">{product.summary}</p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft lg:text-lg">{product.description}</p>
            <a href={site.phoneHref} className="mt-7 inline-flex rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest/90">제품 문의 · {site.phoneLabel}</a>
          </div>
        </div>

        <section className="mt-12 lg:mt-16">
          <div role="tablist" aria-label={`${product.title} 상세 정보`} className={`grid grid-cols-2 overflow-hidden rounded-xl border border-line ${product.delivery ? "sm:grid-cols-4" : "sm:grid-cols-3"}`}>
            {tabs.map((tab) => (
              <button key={tab.id} id={`tab-${tab.id}`} type="button" role="tab" aria-selected={activeTab === tab.id} aria-controls="product-panel" onClick={() => setActiveTab(tab.id)} className={`min-h-14 border-b border-r border-line px-3 py-3 text-sm font-semibold transition-colors last:border-r-0 sm:border-b-0 ${activeTab === tab.id ? "bg-forest text-white" : "bg-white text-ink-soft hover:bg-[#f5f6f1] hover:text-forest"}`}>
                {tab.label}
              </button>
            ))}
          </div>
          <div id="product-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`} className="min-h-[240px] rounded-b-2xl border border-t-0 border-line px-5 py-7 sm:px-8 sm:py-9">
            {activeTab === "intro" && <>
              <h2 className="text-2xl font-bold text-ink">제품소개</h2>
              <p className="mt-4 max-w-4xl whitespace-pre-line leading-relaxed text-ink-soft">{product.detail}</p>
              {product.specs && <div className="mt-7 rounded-xl bg-[#f7f7f3] p-5 sm:p-6"><h3 className="font-bold text-ink">제품 규격</h3><ul className="mt-3 space-y-2">{product.specs.map((spec) => <li key={spec} className="flex gap-2 text-sm leading-relaxed text-ink-soft"><Check className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />{spec}</li>)}</ul></div>}
            </>}
            {activeTab === "usage" && <><h2 className="text-2xl font-bold text-ink">사용·설치방법</h2><p className="mt-4 max-w-4xl whitespace-pre-line leading-relaxed text-ink-soft">{product.usage}</p></>}
            {activeTab === "cases" && <><h2 className="text-2xl font-bold text-ink">설치사례·방제효과</h2><p className="mt-4 max-w-4xl whitespace-pre-line leading-relaxed text-ink-soft">{product.cases}</p>{product.casePhotos?.length ? <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{product.casePhotos.map((photo) => <figure key={photo.src} className="overflow-hidden rounded-xl bg-[#f7f7f3]"><img src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full object-cover"/><figcaption className="px-4 py-3 text-sm font-semibold text-ink">{photo.caption}</figcaption></figure>)}</div> : <div className="mt-6 rounded-xl border border-dashed border-line bg-[#fafaf8] p-5 text-sm text-ink-soft">현장별 사진과 구체적인 방제 결과는 자료 수급 후 추가할 예정입니다.</div>}</>}
            {activeTab === "delivery" && product.delivery && <><h2 className="text-2xl font-bold text-ink">납품실적</h2><p className="mt-3 text-ink-soft">포충기 조달 납품 요약</p><div className="mt-6 grid gap-3 sm:grid-cols-3">{deliveryStats.map((stat) => <div key={stat.id} className="rounded-xl bg-[#f7f7f3] p-5"><PackageCheck className="h-5 w-5 text-forest" aria-hidden="true"/><p className="mt-3 text-sm text-ink-soft">{stat.label}</p><p className="mt-1 text-xl font-bold text-ink">{stat.value}</p></div>)}</div><p className="mt-5 text-sm text-ink-soft">상세 납품처 목록은 공개 데이터가 준비되면 연결할 수 있습니다.</p></>}
          </div>
        </section>
      </div>
    </main>
  )
}
