// 납품실적 요약. 원본 목록은 노출하지 않는다.
// 이후 '납품실적 상세' 페이지에서 TanStack Table로 표를 만들 때
// records 배열에 상세 데이터를 채워 재사용할 수 있도록 구조를 분리해 둔다.
export const deliverySummary = {
  periodStart: "2013",
  periodEnd: "2026",
  totalCount: 560,
  agencyCount: 152,
  note: "다수공급자계약을 통한 포충기 납품 기록",
}

export const deliveryStats = [
  { id: "period", label: "납품 기간", value: "2013–2026" },
  { id: "count", label: "조달 납품", value: "560건" },
  { id: "agency", label: "수요기관", value: "152곳" },
]

// 상세 페이지에서 채울 원본 레코드 자리. Home에서는 표 UI를 넣지 않는다.
export const deliveryRecords = []

// 왜 대광산업 제품인가 - 확인된 사실만 사용한다.
export const companyFacts = [
  {
    id: "manufacture",
    title: "제조·공급",
    description: "포충기와 끈끈이 롤트랩을 직접 제조하고 공급합니다.",
  },
  {
    id: "fields",
    title: "적용 분야별 제품 정보",
    description: "산림·농가·공원·시설재배 등 적용 분야에 맞는 제품 정보를 제공합니다.",
  },
  {
    id: "record",
    title: "조달 납품 기록",
    description: "2013~2026년 조달 납품 560건, 수요기관 152곳의 포충기 납품 기록이 있습니다.",
  },
]
