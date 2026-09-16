import { useEffect, useState } from "react"

const VIDEO_SRC = "/hero-video.mp4"

// 정직한 자리표시: 실제 제품·공장 사진이 아직 없으므로
// 제품 재질, 롤 형태, 제조 공정을 연상시키는 추상 그래픽만 사용한다.
function PosterPlaceholder() {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-white"
      role="img"
      aria-label="포충기·끈끈이 롤트랩 제조 현장 이미지 자리표시"
    >
      {/* 롤 형태를 연상시키는 동심원 */}
      <svg
        className="absolute right-[-10%] top-1/2 h-[130%] w-auto -translate-y-1/2"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        {[180, 150, 120, 90, 60, 30].map((r) => (
          <circle
            key={r}
            cx="200"
            cy="200"
            r={r}
            stroke="#14532d"
            strokeOpacity={r % 60 === 0 ? "0.35" : "0.15"}
            strokeWidth="2"
          />
        ))}
        <circle cx="200" cy="200" r="10" fill="#14532d" fillOpacity="0.4" />
      </svg>

      {/* 롤 소재의 층/재단선을 연상시키는 수직 스트라이프 */}
      <div className="absolute inset-y-0 left-0 flex w-1/2 flex-col justify-center gap-3 pl-8">
        {[0.9, 0.7, 0.55, 0.4, 0.28].map((w, i) => (
          <div
            key={i}
            className="h-2 rounded-full bg-forest/20"
            style={{ width: `${w * 100}%` }}
          />
        ))}
      </div>

      <div className="absolute bottom-6 left-8 max-w-xs text-sm font-medium text-ink-soft">
        제품·제조 현장 이미지 준비 중
      </div>
    </div>
  )
}

export default function HeroMedia() {
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // 모바일/reduced-motion에서는 항상 poster placeholder를 보여 준다.
    if (!isDesktop || reducedMotion) return

    let active = true
    // public/hero-video.mp4 파일이 존재할 때만 재생한다.
    fetch(VIDEO_SRC, { method: "HEAD" })
      .then((res) => {
        const type = res.headers.get("content-type") || ""
        if (active && res.ok && !type.includes("text/html")) {
          setShowVideo(true)
        }
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-white lg:aspect-[5/4]">
      {showVideo ? (
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onError={() => setShowVideo(false)}
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
      ) : (
        <PosterPlaceholder />
      )}
    </div>
  )
}
