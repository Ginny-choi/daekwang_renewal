import { t } from "@/i18n";
// 회사 기본 정보 및 연락처.
// 회사 주소는 푸터와 지도에서 함께 사용한다.
export const site = {
  name: t("Directions.058"),
  address: t("site.520"),
  mapAddress: "부산광역시 강서구 맥도길415번길 143-14",
  nameEn: "DAEKWANG INDUSTRIAL",
  tagline: t("site.521"),
  // 푸터에 기재된 회사 대표 연락처를 사용한다.
  phoneHref: "tel:0519713353",
  phoneLabel: "051-971-3353",
};

// 데스크톱 가로 GNB. 햄버거 메뉴는 모바일에서만 사용한다.
export const navItems = [
  { label: t("CompanyPage.025"), href: "about" },
  { label: t("ProductDetail.188"), href: "products" },
  { label: t("PestInfo.138"), href: "pests" },
  { label: t("SupportPage.210"), href: "support" },
];
