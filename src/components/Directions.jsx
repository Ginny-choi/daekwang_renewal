import { t } from "@/i18n";
import { useEffect, useRef, useState } from "react"
import { MapPin } from "lucide-react"

import { site } from "@/data/site"

const locations = [
  { name: t("Directions.058"), address: site.address, phone: site.phoneLabel, phoneHref: site.phoneHref, fax: "051-971-3354" },
]
let sdkPromise
function loadMaps(key) {
  if (window.kakao?.maps?.services) return Promise.resolve(window.kakao.maps)
  if (!sdkPromise) sdkPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script")
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(key)}&autoload=false&libraries=services`
    script.onload = () => {
      if (!window.kakao?.maps) { reject(new Error(t("Directions.059"))); return }
      window.kakao.maps.load(() => resolve(window.kakao.maps))
    }
    script.onerror = () => { sdkPromise = null; reject(new Error(t("Directions.059"))) }
    document.head.appendChild(script)
  })
  return sdkPromise
}

function LocationMap({ location }) {
  const container = useRef(null)
  const key = import.meta.env.VITE_KAKAO_MAP_APP_KEY
  const [status, setStatus] = useState(key ? "loading" : "unconfigured")
  useEffect(() => {
    if (!key) return
    let cancelled = false
    let observer
    loadMaps(key).then((maps) => {
      if (cancelled) return
      new maps.services.Geocoder().addressSearch(site.mapAddress, (results, resultStatus) => {
        if (cancelled) return
        if (resultStatus !== maps.services.Status.OK || !results.length) { setStatus("error"); return }
        const center = new maps.LatLng(Number(results[0].y), Number(results[0].x))
        const map = new maps.Map(container.current, { center, level: 3 })
        new maps.Marker({ map, position: center })
        map.addControl(new maps.ZoomControl(), maps.ControlPosition.RIGHT)
        observer = new ResizeObserver(() => { map.relayout(); map.setCenter(center) })
        observer.observe(container.current)
        setStatus("ready")
      })
    }).catch(() => { if (!cancelled) setStatus("error") })
    return () => { cancelled = true; observer?.disconnect() }
  }, [key, location.address])
  return <div className="relative h-[340px] overflow-hidden rounded-xl border border-line bg-[#f7f7f3] sm:h-[400px]">
    <div ref={container} className="h-full w-full" aria-label={t("Directions.060", {value0: location.name})} />
    {status !== "ready" && <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-5 text-center"><MapPin className="h-9 w-9 text-forest" aria-hidden="true" /><p className="text-lg font-semibold text-ink">{location.name}</p><p className="text-base text-ink-soft">{location.address}</p><p className="text-sm text-ink-soft">{status === "loading" ? t("Directions.061") : t("Directions.062")}</p></div>}
  </div>
}

export default function Directions() {
  return <section className="mx-auto max-w-content px-5 py-12 lg:px-8 lg:py-16">
    <h2 className="text-2xl font-bold text-ink sm:text-3xl">{t("CompanyPage.028")}</h2>
    <div className="mt-8 space-y-12">{locations.map((location) => <article key={location.name}>
      <h3 className="mb-4 text-xl font-bold text-ink">{location.name}</h3>
      <LocationMap location={location} />
      <address className="mt-5 space-y-2 text-base not-italic leading-relaxed text-ink sm:text-lg"><p><strong>{t("Directions.063")}</strong> · {location.address}</p><p><strong>{t("Directions.064")}</strong> · <a href={location.phoneHref} className="underline underline-offset-4">{location.phone}</a>{location.fax && <span className="ml-5 inline-block">{t("Directions.065")}{location.fax}</span>}</p></address>
      <div className="mt-5 flex flex-wrap gap-3"><a href={`https://map.kakao.com/link/search/${encodeURIComponent(site.mapAddress)}`} target="_blank" rel="noreferrer" className="rounded-lg bg-[#fee500] px-6 py-4 text-base font-bold text-[#191919]">{t("Directions.066")}</a><a href={`https://map.naver.com/p/search/${encodeURIComponent(site.mapAddress)}`} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-6 py-4 text-base font-bold text-forest">{t("Directions.067")}</a></div>
    </article>)}</div>
  </section>
}
