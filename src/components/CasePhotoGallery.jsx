import { t } from "@/i18n";
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react"

export default function CasePhotoGallery({ photos }) {
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const opener = useRef(null)
  const move = (step) => setIndex((current) => (current + step + photos.length) % photos.length)

  useEffect(() => {
    if (index === null) return
    const modal = dialog.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    modal.showModal()
    return () => {
      modal.close()
      document.body.style.overflow = previousOverflow
      opener.current?.focus()
    }
  }, [index !== null])

  const photo = index === null ? null : photos[index]
  return <>
    <p className="mt-7 text-sm font-normal leading-relaxed text-ink-soft">{t("CasePhotoGallery.011")}</p>
    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((item, i) => <button key={item.src} type="button" aria-label={t("CasePhotoGallery.012", {value0: item.caption})} onClick={(event) => { opener.current = event.currentTarget; setIndex(i) }} className="group overflow-hidden rounded-xl border border-line bg-[#f7f7f3] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">
        <div className="relative aspect-[4/3] overflow-hidden"><img src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover" style={item.thumbnailScale ? { transform: `scale(${item.thumbnailScale})` } : undefined} /><span className="absolute bottom-3 right-3 rounded-full bg-black/60 p-2 text-white"><Expand className="h-4 w-4" aria-hidden="true" /></span></div>
        <span className="block px-4 py-3 text-sm font-semibold text-ink">{item.caption}</span>
      </button>)}
    </div>
    <dialog ref={dialog} aria-label={t("CasePhotoGallery.013")} onCancel={() => setIndex(null)} onClose={() => setIndex(null)} onClick={(event) => { if (event.target === event.currentTarget) setIndex(null) }} onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); move(-1) } if (event.key === "ArrowRight") { event.preventDefault(); move(1) } }} className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80">
      {photo && <div className="flex h-full flex-col" onClick={() => setIndex(null)}>
        <div className="flex shrink-0 items-center justify-between gap-4 px-5 py-3" onClick={(event) => event.stopPropagation()}><p aria-live="polite" className="text-sm">{index + 1} / {photos.length} · {photo.caption}</p><button type="button" aria-label={t("CasePhotoGallery.014")} onClick={() => setIndex(null)} className="rounded-full p-3 hover:bg-white/15 focus-visible:outline"><X aria-hidden="true" /></button></div>
        <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 pb-6 sm:px-20">
          <button type="button" aria-label={t("CasePhotoGallery.015")} onClick={(event) => { event.stopPropagation(); move(-1) }} className="absolute left-1 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/25 sm:left-5"><ChevronLeft aria-hidden="true" /></button>
          <img key={photo.src} src={photo.src} alt={photo.alt} onClick={(event) => event.stopPropagation()} className="h-auto max-h-full w-auto max-w-full object-contain" />
          <button type="button" aria-label={t("CasePhotoGallery.016")} onClick={(event) => { event.stopPropagation(); move(1) }} className="absolute right-1 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/25 sm:right-5"><ChevronRight aria-hidden="true" /></button>
        </div>
      </div>}
    </dialog>
  </>
}
