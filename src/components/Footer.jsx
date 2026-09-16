import { site } from "@/data/site"

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-content flex-col gap-2 px-5 py-10 lg:px-8">
        <div className="flex flex-col leading-none">
          <span className="text-lg font-bold text-ink">{site.name}</span>
          <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
            {site.nameEn}
          </span>
        </div>
        <p className="mt-2 text-base text-ink-soft">{site.tagline}</p>
        <p className="mt-4 text-sm text-ink-soft">
          &copy; {new Date().getFullYear()} {site.name}. 프로토타입 페이지입니다.
        </p>
      </div>
    </footer>
  )
}
