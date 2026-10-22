import PhotoPlaceholder from "./PhotoPlaceholder"

const pestGroups = [
  { id: "forest", title: "산림 해충" },
  { id: "agriculture", title: "농업·과수 해충" },
  { id: "greenhouse", title: "시설재배 해충" },
  { id: "site", title: "사업장 방제 대상" },
]

export default function TargetPests() {
  return (
    <section id="pests" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">TARGET PESTS</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink lg:text-4xl">어떤 해충을 방제하나요?</h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-soft lg:text-base">
            대상 해충 사진과 정확한 이름은 제품별 확인 자료를 받은 뒤 배치할 수 있도록 이미지 영역을 마련했습니다.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {pestGroups.map((group) => (
            <article key={group.id} className="overflow-hidden rounded-2xl border border-line bg-[#f8f7f2]">
              <PhotoPlaceholder label="대상 해충 사진 추가 자리" className="aspect-[4/3]" />
              <div className="flex items-center justify-between px-4 py-3 sm:px-5">
                <h3 className="text-sm font-semibold text-ink sm:text-base">{group.title}</h3>
                <span className="text-xs text-ink-soft">사진 자료 필요</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
