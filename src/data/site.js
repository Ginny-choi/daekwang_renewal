// 회사 기본 정보 및 연락처.
// 실제 주소·전화번호·사업자 정보는 아직 확정되지 않았으므로 placeholder 값을 사용한다.
export const site = {
  name: "대광산업",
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
  { label: "고객센터", href: "support" },
];
