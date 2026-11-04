// 회사 기본 정보 및 연락처.
// 회사 주소는 푸터와 지도에서 함께 사용한다.
export const site = {
  name: "대광산업",
  address: "부산광역시 강서구 맥도길415번길 143-14",
  nameEn: "DAEKWANG INDUSTRIAL",
  tagline: "포충기 · 끈끈이 롤트랩 제조",
  // 푸터에 기재된 회사 대표 연락처를 사용한다.
  phoneHref: "tel:0519713353",
  phoneLabel: "051-971-3353",
};

// 데스크톱 가로 GNB. 햄버거 메뉴는 모바일에서만 사용한다.
export const navItems = [
  { label: "회사소개", href: "about" },
  { label: "제품소개", href: "products" },
  { label: "해충 정보", href: "pests" },
  { label: "고객센터", href: "support" },
];
