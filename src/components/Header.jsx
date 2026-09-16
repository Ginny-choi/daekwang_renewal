import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { navItems, site } from "@/data/site"

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-20 max-w-content items-center justify-between px-5 lg:px-8">
        {/* 좌측 로고 */}
        <a href="#top" className="flex flex-col leading-none" aria-label={`${site.name} 홈`}>
          <span className="text-xl font-bold tracking-tight text-ink lg:text-2xl">
            {site.name}
          </span>
          <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
            {site.nameEn}
          </span>
        </a>

        {/* 데스크톱/태블릿 가로 GNB - 메뉴를 펼쳐서 직관적으로 보여준다 */}
        <nav aria-label="주요 메뉴" className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-8">
            {navItems.map((item, i) => (
              <li key={`${item.label}-${i}`}>
                <a
                  href={item.href}
                  className="text-base font-medium text-ink transition-colors hover:text-forest lg:text-[17px]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 데스크톱/태블릿 우측 액션 */}
        <div className="hidden items-center gap-4 md:flex lg:gap-5">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 text-lg font-semibold text-ink transition-colors hover:text-forest lg:flex"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {site.phoneLabel}
          </a>
          <a href={site.phoneHref} className={buttonVariants({ variant: "primary" })}>
            제품 문의
          </a>
        </div>

        {/* 모바일에서만 햄버거 메뉴를 쓴다 */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink md:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {/* 모바일 메뉴 패널 */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="모바일 메뉴"
          className="border-t border-line bg-white md:hidden"
        >
          <ul className="mx-auto max-w-content px-5 py-2">
            {navItems.map((item, i) => (
              <li key={`m-${item.label}-${i}`} className="border-b border-line last:border-b-0">
                <a
                  href={item.href}
                  className="block py-4 text-lg font-medium text-ink"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mx-auto flex max-w-content flex-col gap-3 px-5 pb-6 pt-2">
            <a
              href={site.phoneHref}
              className="flex items-center justify-center gap-2 text-lg font-semibold text-ink"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {site.phoneLabel}
            </a>
            <a
              href={site.phoneHref}
              className={buttonVariants({ variant: "primary", size: "lg", className: "w-full" })}
            >
              제품 문의
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
