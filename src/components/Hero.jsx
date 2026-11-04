import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-forest-deep sm:min-h-[640px] lg:min-h-[calc(100svh-5rem)]"
    >
      <img
        src="/images/hero-greenhouse.jpg"
        alt="작물 사이에 설치된 노란 점착 롤트랩"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-black/5" />
      <div className="mx-auto w-full max-w-content px-5 pb-14 pt-24 lg:px-8 lg:pb-20">
        <p className="text-sm font-semibold tracking-[0.16em] text-white/80">
          DAEKWANG INDUSTRIAL
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          접착 기술로 완성하는
          <br /> 해충 방제 제품
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          자체 개발한 접착 기술을 기반으로 포충기 및 점착식 해충 포획 제품을
          제조합니다.
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          대광산업은 자체 브랜드 제품 생산부터 OEM 제조, 공공기관 납품까지
          다양한 제조·공급 경험을 보유하고 있습니다.
        </p>
        <a
          href="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#f0f0e9]"
        >
          제품 살펴보기 <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <span className="absolute bottom-6 right-6 text-xs font-medium tracking-[0.12em] text-white/75 sm:right-10">
        01 / FIELD SOLUTIONS
      </span>
    </section>
  );
}
