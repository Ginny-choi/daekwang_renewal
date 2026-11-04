import { useState } from "react";

const pests = [
  {
    id: "mouse",
    title: "쥐",
    heading: "쥐의 특성",
    description:
      "쥐는 먹이와 물이 있고 조용한 곳이면 어디든지 서식처가 된다.\n옥내에서는 이중벽 사이, 마루나 천정 등의 공간, 가구나 쌓아놓은 저장물의 밑 등 사람의 손이 미치지 않는 장소에 은신처를 만든다.\n옥외에서는 쓰레기처리장, 하수구 등에 많은 수의 쥐가 서식한다.\n쥐구멍은 은신과 둥지를 만들기 위한 것으로 주로 시궁쥐가 구멍을 파고 생쥐와 곰쥐는 특별한 경우에만 판다.\n구멍의 깊이는 지하로부터 약 30~40cm이고 총 길이는 보통 1m 정도지만 때로는 2~3m의 것도 있다.\n대체로 1개 혹은 2개의 비상탈출용 통로를 가지고 있다.",
    image: "/images/pests/mouse-simple-v2.png",
  },
  {
    id: "cockroach",
    title: "바퀴벌레",
    heading: "바퀴벌레의 특성",
    description:
      "바퀴벌레는 일생에 여러번 교미를 하지만 단 한번만의 교미를 통해서도 여러 차례의 수정란 덩어리를 생산할 수 있으며, 경우에 따라서 수컷없이 생식이 가능한 처녀생식까지 가능하다. 바퀴는 생존하기 위한 조건들이 그렇게 까다롭지 않다.\n약간의 먹이, 온도, 습도, 은신처만 있으면 살아가는데 족하다.\n낮게는 영하 12℃, 습도 40%에서 바퀴는 살 수 있으며, 바퀴는 살아있는 동안 늘 먹이 근처에서 서식하며 먹이를 찾기 위하여 끊임없이 돌아다니고 때로는 집단 이주 까지도 실행한다.",
    image: "/images/pests/cockroach-simple-v2.png",
  },
  {
    id: "lanternfly",
    title: "꽃매미",
    heading: "꽃매미의 특성",
    description:
      "몸 길이는 14~15mm, 날개를 편 길이 40~50mm이다.\n몸빛깔은 연한 갈색이고 가슴 및 특히 배의 등면은 어두운 갈색인 경우가 많다.\n정수리의 앞끝은 등쪽으로 수직으로 접혀서 넓고 급하게 굽었다.\n얼굴은 너비가 넓고 갈색이다. 겹눈은 갈색을 띠며, 홑눈은 겹눈의 바로 밑에 있고 역시 갈색이다. 촉각(더듬이)의 기부는 붉다.\n앞가슴판은 연한 갈색이고, 정중선은 불록하지 않다.\n앞날개는 연한 회색빛을 띤 초록색 또한 연한 회색빛을 띤 갈색이며, 기부의 2/3되는 곳까지 검고 둥근 점무늬가 흩어져 있다.\n날개맥은 연한 갈색인데 아름다운 그물눈처럼 정교하게 나타난다.\n몸의 밑면과 다리는 어두운 갈색이다.\n한국, 일본, 중국(북동부) 등지에 분포한다.",
    image: "/images/pests/lanternfly-simple-v2.png",
    products: [{ id: "dajaba-roll-trap", title: "다자바롤트랩" }, { id: "super-roll-trap", title: "슈퍼롤트랩" }],
  },
  {
    id: "fly",
    title: "파리",
    heading: "파리의 특성",
    description:
      "파리의 종류에 따라 유충의 크기가 다르지만 쉬파리류와 검정파리류는 제3령충의 몸길이가 2~3cm이다. 거의 모든 파리는 다른 곤충과 다르게 날개가 1쌍이고 털이 많고 빠르며 겹눈이 발달해 있다.\n알은 동물들의 사체, 음식물쓰레기, 배설물 등에 낳고 종에 따라서는 기생을 하는 경우도 있으며, 동물의 사체나 음식등이 부패한 상태에 따라 찾아오는 종류도 다르다.\n어떤 파리는 신선한 것을 좋아하고, 어떤 파리는 약간 상한것을, 또 어떤 파리는 심하게 부패한 것을 좋아한다.",
    image: "/images/pests/fly-simple-v2.png",
  },
  {
    id: "oak-wilt",
    title: "참나무 시들음병 / 매개충",
    description:
      "참나무 시들음병은 매개충인 광릉 긴나무좀이 나무를 파고들어 곰팡이균이 수분과 양분의 흐름을 막아 나무를 말라 죽게 한다.\n이병은 지난 2004년 경기도에서 처음으로 발견됐고, 충남지역에서는 1만 2천 여 그루가 감염된 것으로 확인됐다.\n손톱만한 크기에 갈색을 띤 광릉 긴나무좀벌레는 한번 옮겨왔다 하면 2~3개월 안에 나무를 말라 죽게 만들어 참나무 에이즈 라고도 불린다.",
    historical: true,
    products: [{ id: "super-roll-trap", title: "슈퍼롤트랩" }],
  },
];

export default function PestInfo() {
  const [selected, setSelected] = useState("lanternfly");
  const pest = pests.find((item) => item.id === selected);
  return (
    <main className="min-h-[65vh] bg-white pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <p className="text-sm font-semibold tracking-[0.16em] text-forest">
          PEST INFORMATION
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          해충 정보
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          해충의 특징과 수목 피해를 제공 자료로 살펴보세요.
        </p>
        <nav aria-label="해충 종류" className="mt-8 flex flex-wrap gap-2">
          {pests.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected === item.id}
              onClick={() => setSelected(item.id)}
              className={`rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${selected === item.id ? "border-forest bg-forest text-white" : "border-line bg-white text-ink-soft hover:text-forest"}`}
            >
              {item.title}
            </button>
          ))}
        </nav>
        <article
          aria-live="polite"
          className="mt-6 rounded-2xl border border-line p-5 sm:p-8"
        >
          <div className="grid gap-7 md:grid-cols-[240px_minmax(0,1fr)] md:items-start">
            {pest.image && (
              <figure className="overflow-hidden rounded-xl bg-[#fafaf7] p-4">
                <img
                  src={pest.image}
                  alt={`${pest.title} 일러스트`}
                  className="mx-auto aspect-square w-full max-w-[280px] object-contain"
                />
              </figure>
            )}
            <div className={pest.image ? "" : "md:col-span-2"}>
              <h2 className="text-2xl font-bold text-ink">
                {pest.heading || pest.title}
              </h2>
              {pest.pending ? (
                <div className="mt-5 rounded-xl bg-[#f7f7f3] p-6">
                  <p className="font-semibold text-ink">자료 확인 중</p>
                  <p className="mt-2 leading-relaxed text-ink-soft">
                    해충 설명 원문을 확인한 후 특징과 관련 정보를
                    안내하겠습니다.
                  </p>
                </div>
              ) : (
                <>
                  <p className="mt-5 max-w-4xl whitespace-pre-line leading-relaxed text-ink-soft">
                    {pest.description}
                  </p>

                  {pest.id === "lanternfly" && (
                    <section
                      className="mt-8"
                      aria-labelledby="lanternfly-photos"
                    >
                      <h3
                        id="lanternfly-photos"
                        className="text-xl font-bold text-ink"
                      >
                        꽃매미의 생육 모습
                      </h3>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {[
                          ["nymph.jpg", "꽃매미 약충"],
                          [
                            "late-nymph.jpg",
                            "붉은색과 검은색 무늬의 꽃매미 약충",
                          ],
                          ["adult.jpg", "날개를 접고 있는 꽃매미 성충"],
                          ["wings.jpg", "날개를 펼친 꽃매미 성충"],
                        ].map(([file, alt]) => (
                          <img
                            key={file}
                            src={`/images/pests/lanternfly/${file}`}
                            alt={alt}
                            className="h-auto w-full"
                            loading="lazy"
                          />
                        ))}
                      </div>
                    </section>
                  )}
                  {pest.notes?.length > 0 && (
                    <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink-soft">
                      {pest.notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  )}

                  {pest.historical && (
                    <div className="mt-8 space-y-8">
                      <p className="rounded-lg bg-[#f7f7f3] p-4 text-sm leading-relaxed text-ink-soft">
                        아래 설명과 피해현황은 제공된 과거 자료의 내용입니다.
                        현재 발생 현황을 나타내지 않습니다.
                      </p>
                      <section aria-labelledby="oak-damage-photos">
                        <h3
                          id="oak-damage-photos"
                          className="text-xl font-bold text-ink"
                        >
                          참나무 시들음병 피해
                        </h3>
                        <div className="mt-4 grid grid-cols-3 items-start gap-2 sm:grid-cols-4">
                          {[
                            ["trunk.jpg", "참나무 줄기의 피해 모습"],
                            ["base.jpg", "참나무 밑동의 피해 모습"],
                            ["entry-hole.jpg", "광릉 긴나무좀의 구멍"],
                          ].map(([file, alt]) => (
                            <img
                              key={file}
                              src={`/images/pests/oak-wilt/${file}`}
                              alt={alt}
                              className={`h-auto w-full ${file === "entry-hole.jpg" ? "sm:col-span-2" : ""}`}
                              loading="lazy"
                            />
                          ))}
                        </div>
                      </section>
                      <section aria-labelledby="oak-damage-table">
                        <h3
                          id="oak-damage-table"
                          className="text-xl font-bold text-ink"
                        >
                          참나무 시들음병 피해사례
                        </h3>
                        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                          <table className="w-full min-w-[600px] border-collapse text-sm sm:text-base">
                            <thead className="bg-[#d9e9ec]">
                              <tr>
                                <th
                                  scope="col"
                                  className="border-b border-r border-line px-4 py-3 text-ink"
                                >
                                  지역
                                </th>
                                <th
                                  scope="col"
                                  className="border-b border-line px-4 py-3 text-ink"
                                >
                                  피해현황
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                [
                                  "경기도",
                                  "09년 전국 피해 량의 41%가 경기도 지역에서 발생",
                                ],
                                [
                                  "경기도 성남시",
                                  "04년 103Ha, 109Ha . 06년 1,305Ha 지속적 증가",
                                ],
                                ["경기도 고양시", "6만 3천여 그루 발병"],
                                ["경기도 하남시", "2만 1천여 그루 발병"],
                                ["경기도 남양주", "1만 3천여 그루 발병"],
                                ["경기도 광주시", "9천 7백 그루 발병"],
                                [
                                  "서울특별시",
                                  "08년 남산 일대 36Ha 560여 그루",
                                ],
                                [
                                  "대전광역시",
                                  "08년 식장산 일대 80Ha 2500여 그루",
                                ],
                              ].map(([region, damage]) => (
                                <tr
                                  key={region}
                                  className="odd:bg-white even:bg-[#fafaf8]"
                                >
                                  <th
                                    scope="row"
                                    className="border-b border-r border-line px-4 py-3 font-medium text-ink-soft"
                                  >
                                    {region}
                                  </th>
                                  <td className="border-b border-line px-4 py-3 text-ink-soft">
                                    {damage}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                          자료 원문 문구: “※ 상기 피해 현황뿐 아니라 현재
                          전국적으로 피해가 확대되고 있다.”
                        </p>
                      </section>
                    </div>
                  )}
                  {pest.products?.length > 0 && (
                    <>
                      <h3 className="mt-8 font-bold text-ink">
                        관련 제품 자료
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {pest.products.map((product) => (
                          <a
                            key={product.id}
                            href={`/products/${product.id}`}
                            className="rounded-full border border-line px-5 py-3 text-sm font-semibold text-forest hover:bg-[#f7f7f3]"
                          >
                            {product.title} →
                          </a>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
