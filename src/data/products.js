import { t } from "@/i18n";
import { assetUrl } from "@/lib/urls";
// 제공 자료에 따른 제품 정보
export const products = [
  {
    id: "super-roll-trap",
    title: t("PestInfo.132"),
    category: t("ProductFamilies.198"),
    description:
      t("products.407"),
    summary: t("products.408"),
    image: assetUrl("/images/products/super-roll-trap.jpg"),
    detail:
      t("products.409"),
    usage:
      t("products.410"),
    cases:
      t("products.411"),
    specs: [t("products.412"), t("products.413"), t("products.414")],
    casePhotos: [
      {
        src: assetUrl("/images/cases/super-roll-gallery/case-01.jpg"),
        alt: t("products.415"),
        caption: t("products.416"),
      },
      {
        src: assetUrl("/images/cases/super-roll-gallery/case-02.jpg"),
        alt: t("products.417"),
        caption: t("products.418"),
      },
      {
        src: assetUrl("/images/cases/super-roll-gallery/case-03.jpg"),
        alt: t("products.419"),
        caption: t("products.420"),
      },
      {
        src: assetUrl("/images/cases/super-roll-gallery/case-04.jpg"),
        alt: t("products.421"),
        caption: t("products.422"),
      },
      {
        src: assetUrl("/images/cases/super-roll-gallery/case-05.jpg"),
        alt: t("products.423"),
        caption: t("products.424"),
      },
      {
        src: assetUrl("/images/cases/super-roll-gallery/case-06.jpg"),
        alt: t("products.425"),
        caption: t("products.426"),
      },
      {
        src: assetUrl("/images/cases/super-roll-gallery/case-07.jpg"),
        alt: t("products.427"),
        caption: t("products.428"),
      },
      {
        src: assetUrl("/images/cases/super-roll-gallery/case-08.jpg"),
        alt: t("products.429"),
        caption: t("products.430"),
      },
      {
        src: assetUrl("/images/cases/super-roll-gallery/case-09.jpg"),
        alt: t("products.431"),
        caption: t("products.432"),
        thumbnailScale: 1.9,
      },
      {
        src: assetUrl("/images/cases/super-roll-trap-install.jpg"),
        alt: t("products.433"),
        caption: t("products.434"),
      },
      {
        src: assetUrl("/images/cases/super-roll-trap-effect-orchard.jpg"),
        alt: t("HomeFieldImages.107"),
        caption: t("products.435"),
      },
      {
        src: assetUrl("/images/cases/super-roll-trap-effect-peach.jpg"),
        alt: t("products.436"),
        caption: t("products.437"),
      },
    ],
    locations: [
      t("products.438"),
      t("products.439"),
      t("products.440"),
      t("products.441"),
    ],
  },
  {
    id: "dajaba-roll-trap",
    title: t("CompanyPage.034"),
    category: t("ProductFamilies.198"),
    description:
      t("products.442"),
    summary: t("products.443"),
    image: assetUrl("/images/products/dajaba-roll-trap.jpg"),
    detail:
      t("products.444"),
    usage:
      t("products.445"),
    cases: t("products.446"),
    specs: [t("products.447"), t("products.448")],
    casePhotos: [
      {
        src: assetUrl("/images/cases/dajaba-roll-trap-gallery/case-01.jpg"),
        alt: t("products.449"),
        caption: t("products.449"),
      },
      {
        src: assetUrl("/images/cases/dajaba-roll-trap-gallery/case-02.jpg"),
        alt: t("products.450"),
        caption: t("products.450"),
      },
      {
        src: assetUrl("/images/cases/dajaba-roll-trap-gallery/case-03.jpg"),
        alt: t("products.451"),
        caption: t("products.451"),
      },
      {
        src: assetUrl("/images/cases/dajaba-roll-trap-gallery/case-04.jpg"),
        alt: t("products.452"),
        caption: t("products.452"),
      },
      {
        src: assetUrl("/images/cases/dajaba-roll-trap-gallery/case-05.jpg"),
        alt: t("products.453"),
        caption: t("products.453"),
      },
      {
        src: assetUrl("/images/cases/dajaba-roll-trap-gallery/case-06.jpg"),
        alt: t("products.454"),
        caption: t("products.454"),
      },
      {
        src: assetUrl("/images/cases/dajaba-roll-trap-gallery/case-07.jpg"),
        alt: t("products.455"),
        caption: t("products.455"),
      },
    ],
    features: [
      t("products.456"),
      t("products.457"),
      t("products.458"),
      t("products.459"),
      t("products.460"),
    ],
    material:
      t("products.461"),
  },
  {
    id: "al-super-hunter",
    title: t("products.462"),
    category: t("products.463"),
    description: t("products.464"),
    summary:
      t("products.465"),
    image: assetUrl("/images/products/al-super-hunter.jpg"),
    detail:
      t("products.466"),
    usage:
      t("products.467"),
    cases: t("products.468"),
    features: [
      t("products.469"),
    ],
    precautions: [
      t("products.470"),
      t("products.471"),
    ],
    specs: [
      t("products.472"),
      t("products.473"),
      t("products.474"),
    ],
  },
  {
    id: "mouse-hunter",
    title: t("products.475"),
    category: t("products.476"),
    description: t("products.477"),
    summary: t("products.478"),
    image: assetUrl("/images/products/dajaba-v1.png"),
    detail:
      t("products.479"),
    usage:
      t("products.480"),
    cases: t("products.481"),
    specs: [
      t("products.482"),
      t("products.483"),
      t("products.484"),
    ],
    casePhotos: [
      {
        src: assetUrl("/images/cases/dajaba-1.jpg"),
        alt: t("products.485"),
        caption: t("products.485"),
      },
    ],
  },
  {
    id: "fly-hunter",
    title: t("products.486"),
    category: t("products.476"),
    description:
      t("products.487"),
    summary: t("products.488"),
    image: assetUrl("/images/products/fly-hunter.jpg"),
    detail:
      t("products.489"),
    usage:
      t("products.490"),
    cases: t("products.491"),
    specs: [
      t("products.492"),
      t("products.493"),
    ],
  },
  {
    id: "house-trap",
    title: t("products.494"),
    category: t("products.495"),
    description:
      t("products.496"),
    summary: t("products.497"),
    image: assetUrl("/images/products/housetrap.png"),
    detail:
      t("products.498"),
    usage:
      t("products.499"),
    cases: t("products.500"),
    specs: [
      t("products.501"),
      t("products.502"),
      t("products.503"),
    ],
    detailAdditional:
      t("products.504"),
    casePhotos: [
      {
        src: assetUrl("/images/cases/house-trap-gallery/case-01.jpg"),
        alt: t("products.505"),
        caption: t("products.505"),
      },
      {
        src: assetUrl("/images/cases/house-trap-gallery/case-02.jpg"),
        alt: t("products.506"),
        caption: t("products.506"),
      },
    ],
  },
  {
    id: "super-hunter",
    title: t("CompanyPage.035"),
    category: t("products.507"),
    description:
      t("products.508"),
    summary:
      t("products.509"),
    image: assetUrl("/images/products/super-hunter.jpg"),
    detail:
      t("products.510"),
    usage:
      t("products.511"),
    cases: t("products.512"),
    features: [
      t("products.513"),
      t("products.514"),
      t("products.515"),
      t("products.516"),
    ],
    locations: [
      t("products.517"),
    ],
    precautions: [
      t("products.518"),
      t("products.519"),
      t("products.471"),
    ],
    specs: [
      t("products.472"),
      t("products.473"),
      t("products.474"),
    ],
  },
];

export const productTabs = [
  {
    id: "intro",
    label: t("ProductDetail.188"),
  },
  {
    id: "usage",
    label: t("ProductDetail.192"),
  },
  {
    id: "cases",
    label: t("ProductDetail.194"),
  },
  {
    id: "delivery",
    label: t("CompanyPage.027"),
  },
];
