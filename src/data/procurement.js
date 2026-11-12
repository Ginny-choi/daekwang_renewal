import { t } from "@/i18n";
// 사용자가 제공한 나라장터 화면 기준. 실시간 계약 상태가 아닙니다.
export const procurement = {
  verifiedAt: "2026-11-04",
  contractType: t("procurement.394"),
  contractEnd: "2029-06-08",
  products: [
    { name: t("procurement.395"), specification: "200mm×100m", identifier: "22502460" },
    { name: t("procurement.396"), specification: "200mm×100m", identifier: "23494697" },
    { name: t("procurement.397"), specification: "200mm×100m", identifier: "23029650" },
    { name: "Fly Roll Trap-01", specification: "200mm×50m", identifier: "25311953" },
  ],
  delivery: { recipient: t("delivery.258"), contractor: t("Directions.058") },
  evaluation: {
    title: t("procurement.398"),
    totalListed: 17,
    // 화면에 보이는 10건만 표기하며 나머지 7건의 등급은 추정하지 않습니다.
    periods: [
      { year: t("procurement.399"), rounds: t("procurement.400"), grade: t("procurement.401") },
      { year: t("procurement.402"), rounds: t("procurement.400"), grade: t("procurement.403") },
      { year: t("procurement.404"), rounds: t("procurement.400"), grade: t("procurement.403") },
      { year: t("procurement.405"), rounds: t("procurement.400"), grade: t("procurement.403") },
      { year: t("procurement.406"), rounds: t("procurement.400"), grade: t("procurement.403") },
    ],
  },
}
