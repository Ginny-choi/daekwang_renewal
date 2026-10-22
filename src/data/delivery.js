// 2010년 납품처와 날짜는 사용자가 제공한 표 이미지에서 옮겼습니다.
export const deliveryRecordsByYear = {
  2010: [
    { recipient: "삼척국유림", date: "10.03.30" },
    { recipient: "강릉국유림", date: "10.03.31" },
    { recipient: "정선국유림", date: "10.04.02" },
    { recipient: "평창국유림", date: "10.04.02" },
    { recipient: "영덕국유림", date: "10.04.02" },
    { recipient: "양구국유림", date: "10.04.05" },
    { recipient: "충주국유림", date: "10.04.05" },
    { recipient: "영주시청", date: "10.04.06" },
    { recipient: "순천시청", date: "10.04.06" },
    { recipient: "서부지방산림청", date: "10.04.06" },
    { recipient: "음성군청", date: "10.04.07" },
    { recipient: "서울지방산림청", date: "10.04.12" },
    { recipient: "평창군청", date: "10.04.12" },
    { recipient: "홍천국유림", date: "10.04.12" },
    { recipient: "태백국유림", date: "10.04.12" },
    { recipient: "울진국유림", date: "10.04.12" },
    { recipient: "보은국유림", date: "10.04.13" },
    { recipient: "산청군청", date: "10.04.15" },
    { recipient: "충주시청", date: "10.04.16" },
    { recipient: "양산시청", date: "10.04.16" },
    { recipient: "단양국유림", date: "10.04.20" },
    { recipient: "봉화군청", date: "10.05.06" },
    { recipient: "가평군예림관", date: "10.05.03" },
    { recipient: "춘천국유림", date: "10.05.06" },
    { recipient: "충남산림환경연구", date: "10.06.20" },
    { recipient: "동두천시청", date: "10.05.28" },
    { recipient: "연천군산림조합", date: "10.06.16" },
    { recipient: "양주지역산림조합", date: "10.06.22" },
  ],
}

// 집계 기간의 총계만 확인되며, 연도별 수요기관/납품일 원본은 아직 제공되지 않았습니다.
export const deliverySummary = {
  periodStart: "2013",
  periodEnd: "2026",
  totalCount: 560,
  agencyCount: 152,
  note: "조달청 다수공급자계약을 통한 포충기 납품 기록",
}

export const deliveryStats = [
  { id: "period", label: "집계 기간", value: "2013–2026" },
  { id: "count", label: "조달 납품", value: "560건" },
  { id: "agency", label: "수요기관", value: "152곳" },
]

export const deliveryYears = Array.from({ length: 17 }, (_, index) => 2010 + index)

export const deliveryRecords = Object.entries(deliveryRecordsByYear).flatMap(([year, records]) =>
  records.map((record) => ({ ...record, year: Number(year) })),
)

export const companyFacts = [
  { id: "manufacture", title: "제조·공급", description: "포충기와 끈끈이 롤트랩을 직접 제조하고 공급합니다." },
  { id: "fields", title: "다양한 적용 현장", description: "산림·과수원·시설재배 환경을 위한 제품을 공급합니다." },
  { id: "record", title: "조달 납품 기록", description: "2013~2026년 조달 납품 560건, 수요기관 152곳의 집계 자료가 있습니다." },
]
