import { t } from "@/i18n";
import { ImagePlus } from "lucide-react"

export default function PhotoPlaceholder({ title, className = "", label = t("PhotoPlaceholder.175") }) {
  return (
    <div className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#e8e9df_0%,#f5f4ee_48%,#dce2d4_100%)] ${className}`}>
      <div className="absolute inset-4 rounded-[1.25rem] border border-dashed border-forest/25" />
      <div className="relative flex flex-col items-center px-5 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-forest shadow-sm">
          <ImagePlus className="h-5 w-5" aria-hidden="true" />
        </span>
        {title && <span className="mt-3 text-sm font-semibold text-ink">{title}</span>}
        <span className="mt-1 text-xs text-ink-soft">{label}</span>
      </div>
    </div>
  )
}
