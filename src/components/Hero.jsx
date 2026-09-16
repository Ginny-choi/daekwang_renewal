import { buttonVariants } from "@/components/ui/button"
import HeroMedia from "./HeroMedia"

export default function Hero() {
  return (
    <section id="top" className="border-b border-line bg-white">
      <div className="mx-auto grid max-w-content items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <p className="text-base font-semibold uppercase tracking-[0.15em] text-forest lg:text-lg">
            포충기 · 끈끈이 롤트랩 제조
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink lg:text-5xl">
            현장에 맞는 해충 방제 제품을 만듭니다.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:text-xl">
            산림 방제, 농가·과수, 공원·녹지, 시설재배 현장을 위한 포충기와 끈끈이 롤트랩
            제품 정보를 제공합니다.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#products" className={buttonVariants({ variant: "primary", size: "lg" })}>
              제품 소개 보기
            </a>
            <a href="#delivery" className={buttonVariants({ variant: "outline", size: "lg" })}>
              납품실적 보기
            </a>
          </div>
        </div>

        <div className="lg:pl-4">
          <HeroMedia />
        </div>
      </div>
    </section>
  )
}
