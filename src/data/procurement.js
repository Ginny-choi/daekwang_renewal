// 사용자가 제공한 나라장터 화면 기준. 실시간 계약 상태가 아닙니다.
export const procurement = {
  verifiedAt: "2026-11-04",
  contractType: "종합쇼핑몰 다수공급자계약(MAS)",
  contractEnd: "2029-06-08",
  products: [
    { name: "만능롤트랩", specification: "200mm×100m", identifier: "22502460" },
    { name: "갈색양면롤트랩", specification: "200mm×100m", identifier: "23494697" },
    { name: "단면FILM롤트랩", specification: "200mm×100m", identifier: "23029650" },
    { name: "Fly Roll Trap-01", specification: "200mm×50m", identifier: "25311953" },
  ],
  delivery: { recipient: "경기도 수원시 공원녹지사업소", contractor: "대광산업" },
  evaluation: {
    title: "계약이행실적평가 최우수 등급 기록",
    totalListed: 17,
    // 화면에 보이는 10건만 표기하며 나머지 7건의 등급은 추정하지 않습니다.
    periods: [
      { year: "2022년", rounds: "001·002회", grade: "우수" },
      { year: "2023년", rounds: "001·002회", grade: "최우수" },
      { year: "2024년", rounds: "001·002회", grade: "최우수" },
      { year: "2025년", rounds: "001·002회", grade: "최우수" },
      { year: "2026년", rounds: "001·002회", grade: "최우수" },
    ],
  },
}
