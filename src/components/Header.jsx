import { locale, localePath, t } from "@/i18n";
import { languageSwitchPath } from "@/i18n/routing.js";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { navItems, site } from "@/data/site";
import { assetUrl } from "@/lib/urls";

const LOGO_IMAGE = assetUrl("/logo.png");

export default function Header() {
  const [open, setOpen] = useState(false);

  const [switchHref, setSwitchHref] = useState(() => languageSwitchPath(window.location, locale === "ko" ? "en" : "ko"));
  useEffect(() => {
    const update = () => setSwitchHref(languageSwitchPath(window.location, locale === "ko" ? "en" : "ko"));
    window.addEventListener("page-state-change", update);
    window.addEventListener("hashchange", update);
    window.addEventListener("popstate", update);
    return () => {
      window.removeEventListener("page-state-change", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("popstate", update);
    };
  }, []);
  const languageLink = <a href={switchHref} hrefLang={locale === "ko" ? "en" : "ko"} lang="en" className="shrink-0 text-xs font-semibold tracking-wide text-ink hover:text-forest">{locale === "ko" ? "ENGLISH" : "KOREAN"}</a>;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-20 max-w-content items-center justify-between px-5 lg:px-8">
        {/* 좌측 로고 */}
        <a
          href={localePath("/")}
          className="flex flex-col leading-none max-w-32"
          aria-label={t("Header.085", {value0: site.name})}
        >
          <img
            src={LOGO_IMAGE}
            alt={site.name}
            className="h-auto w-auto object-contain"
          />
        </a>

        {/* 데스크톱/태블릿 가로 GNB - 메뉴를 펼쳐서 직관적으로 보여준다 */}
        <nav aria-label={t("Header.086")} className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-8">
            {navItems.map((item, i) => (
              <li key={`${item.label}-${i}`}>
                <a
                  href={localePath(`/${item.href}`)}
                  className="whitespace-nowrap text-base font-medium text-ink transition-colors hover:text-forest lg:text-[17px]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 언어 전환 다음에 간격을 두고, 전화 문의를 맨 오른쪽에 배치한다. */}
        <div className="ml-3 flex shrink-0 items-center gap-3 lg:gap-8">
          {languageLink}
          <a
            href={site.phoneHref}
            className={buttonVariants({ variant: "primary", className: "hidden lg:inline-flex" })}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t("FAQ.080")}
          </a>
        {/* 모바일에서만 햄버거 메뉴를 쓴다 */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink md:hidden"
          aria-label={open ? t("Header.087") : t("Header.088")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
        </div>
      </div>

      {/* 모바일 메뉴 패널 */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label={t("Header.089")}
          className="border-t border-line bg-white md:hidden"
        >
          <ul className="mx-auto max-w-content px-5 py-2">
            {navItems.map((item, i) => (
              <li
                key={`m-${item.label}-${i}`}
                className="border-b border-line last:border-b-0"
              >
                <a
                  href={localePath(`/${item.href}`)}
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
          </div>
        </nav>
      )}
    </header>
  );
}
