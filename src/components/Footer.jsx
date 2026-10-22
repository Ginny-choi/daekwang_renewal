export default function Footer() {
  return (
    <footer className="border-t border-line bg-[#fffff]">
      <div className="mx-auto flex max-w-content flex-col-reverse items-start justify-between gap-8 px-4 py-2 sm:flex-row sm:items-center lg:px-8 lg:py-10">
        <div className="min-w-0 space-y-1 text-sm leading-relaxed text-ink-soft sm:text-[15px]">
          <p className="font-semibold text-ink">
            상호명 : 대광산업 <span className="ml-3">대표이사 : 최규하</span>
          </p>
          <p>
            본사 : 부산광역시 강서구 대저2동 6024-2번지
            <span className="ml-2 whitespace-nowrap">
              TEL :{" "}
              <a href="tel:0519713353" className="hover:underline">
                051-971-3353
              </a>
            </span>
            <span className="ml-2 whitespace-nowrap">FAX : 051-971-3354</span>
          </p>
          <p>
            공장 : 부산광역시 강서구 대저2동 5451번지
            <span className="ml-2 whitespace-nowrap">
              TEL :{" "}
              <a href="tel:0519713357" className="hover:underline">
                051-971-3357
              </a>
            </span>
          </p>
          <p className="pt-1 text-xs sm:text-sm">
            COPYRIGHT BY 2011 DAEKWANG INDUSTRIAL. ALL RIGHTS RESERVED.
            <span className="ml-2 whitespace-nowrap">
              E-MAIL :{" "}
              <a href="mailto:goodkhc@naver.com" className="hover:underline">
                goodkhc@naver.com
              </a>
            </span>
          </p>
        </div>
        <img
          src="/logo.png"
          alt="대광산업 Since 1990 Industry"
          className="h-auto w-44 shrink-0 object-contain sm:w-48 lg:w-52"
        />
      </div>
    </footer>
  );
}
