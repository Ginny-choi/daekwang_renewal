import { ArrowUpRight } from "lucide-react"

const imageClass = "h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"

export default function HomeProductShowcases() {
  return (
    <>
      <section aria-labelledby="dajaba-field-title" className="bg-[#f7f5f0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-content px-5 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.4fr] lg:gap-14">
            <div className="order-2 lg:order-1">
              <p className="inline-flex rounded-full border border-ink/20 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-ink-soft">FIELD STORY · 02</p>
              <h2 id="dajaba-field-title" className="mt-5 text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">나무를 지키는<br />다자바롤트랩</h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">나무줄기에 감아 설치하는 끈끈이 롤트랩으로 꽃매미 등 나무를 해치는 해충을 포집합니다. 산림과 과수 현장에서 확인한 설치 사례를 소개합니다.</p>
              <a href="/products/dajaba-roll-trap" className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm font-semibold text-ink transition hover:border-forest hover:text-forest">제품 자세히 보기 <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
            <div className="order-1 grid grid-cols-[0.85fr_1.15fr] items-stretch gap-3 sm:gap-4 lg:order-2">
              <figure className="group relative aspect-[0.78/1] overflow-hidden rounded-2xl bg-[#d7d4c9]">
                <img src="/images/cases/dajaba-roll-trap-install.jpg" alt="나무줄기에 설치된 다자바롤트랩과 포집된 꽃매미" className={imageClass} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-3 pb-4 pt-16 text-xs font-medium text-white sm:px-5 sm:text-sm">나무줄기 설치 사례</figcaption>
              </figure>
              <figure className="group relative aspect-[0.95/1] overflow-hidden rounded-2xl bg-[#d7d4c9] sm:aspect-[1.15/1]">
                <img src="/images/cases/dajaba-roll-trap-capture.jpg" alt="다자바롤트랩에 포집된 꽃매미 약충" className={imageClass} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-3 pb-4 pt-16 text-xs font-medium text-white sm:px-5 sm:text-sm">현장에서 확인하는 방제 효과</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="house-field-title" className="bg-[#eeeae0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-content px-5 lg:px-8">
          <header className="mb-9 max-w-3xl sm:mb-12">
            <p className="inline-flex rounded-full border border-ink/20 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-ink-soft">ABOUT DAEKWANG</p>
            <h2 id="house-field-title" className="mt-5 text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">현장을 이해하고,<br className="sm:hidden" /> 필요한 방제를 만듭니다</h2>
          </header>
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.75fr] lg:gap-16">
            <figure className="group relative aspect-[1.2/1] overflow-hidden rounded-2xl bg-[#d7d4c9] sm:aspect-[1.55/1]">
              <img src="/images/cases/house-trap-field.jpg" alt="나무에 걸어 설치한 하우스트랩 점착판의 현장 모습" className={imageClass} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-5 pb-4 pt-20 text-sm font-medium text-white sm:px-7 sm:pb-6">하우스트랩 현장 설치 사례</figcaption>
            </figure>
            <div>
              <p className="text-base leading-relaxed text-ink sm:text-lg">1990년부터 포충기와 끈끈이 방제 제품을 직접 만들고 공급해 온 대광산업은 산림·과수·시설재배 현장에 맞는 해충 관리 방법을 고민합니다.</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">하우스트랩은 시설재배 환경에서 해충을 유인·포집하는 점착 트랩입니다. 재배 환경과 해충 종류에 맞춰 제품을 선택할 수 있도록 현장 중심의 제품을 소개합니다.</p>
              <a href="/products/house-trap" className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm font-semibold text-ink transition hover:border-forest hover:text-forest">하우스트랩 자세히 보기 <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
