import { t } from "@/i18n";
import { assetUrl } from "@/lib/urls";
// 사용 장소를 중심으로 정리한다. 공공기관은 장소가 아니라 구매 고객이다.
export const fields = [
  {
    id: "forest",
    title: t("fields.384"),
    description: t("fields.385"),
  },
  {
    id: "greenhouse",
    title: t("ApplicationCases.001"),
    description: t("fields.386"),
    image: assetUrl("/images/hero-main-2.jpg"),
    imageAlt: t("fields.387"),
  },
  {
    id: "agriculture",
    title: t("fields.388"),
    description: t("fields.389"),
  },
  {
    id: "livestock",
    title: t("fields.390"),
    description: t("fields.391"),
  },
  {
    id: "business",
    title: t("fields.392"),
    description: t("fields.393"),
  },
]
