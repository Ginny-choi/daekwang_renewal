// 정직한 이미지 자리표시. 실제 제품 사진이 아직 없으므로
// 롤 형태·장비 형태·격자 구조를 연상시키는 추상 그래픽만 사용한다.
function Roll() {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full text-forest" aria-hidden="true">
      {[64, 50, 36, 22].map((r) => (
        <circle key={r} cx="100" cy="80" r={r} fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      ))}
      <circle cx="100" cy="80" r="8" fill="currentColor" fillOpacity="0.4" />
    </svg>
  )
}

function Device() {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full text-forest" aria-hidden="true">
      <rect x="78" y="36" width="44" height="72" rx="6" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <line x1="100" y1="24" x2="100" y2="36" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <line x1="86" y1="120" x2="86" y2="136" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <line x1="114" y1="120" x2="114" y2="136" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      {[50, 62, 74].map((y) => (
        <line key={y} x1="86" y1={y} x2="114" y2={y} stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
      ))}
    </svg>
  )
}

function GridPattern() {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full text-forest" aria-hidden="true">
      {[40, 70, 100, 130, 160].map((x) => (
        <line key={`v${x}`} x1={x} y1="30" x2={x} y2="130" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
      ))}
      {[40, 65, 90, 115].map((y) => (
        <line key={`h${y}`} x1="40" y1={y} x2="160" y2={y} stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
      ))}
    </svg>
  )
}

export default function ProductGraphic({ type }) {
  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center bg-white p-6">
      {type === "roll" && <Roll />}
      {type === "device" && <Device />}
      {type === "grid" && <GridPattern />}
    </div>
  )
}
