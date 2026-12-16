import { localePath, t } from "@/i18n";
import { assetUrl } from "@/lib/urls";
import { usePageState } from "@/i18n/usePageState";

const pests = [
  {
    id: "mouse",
    title: t("PestInfo.123"),
    heading: t("PestInfo.124"),
    description:
      t("PestInfo.125"),
    image: assetUrl("/images/pests/mouse-simple-v2.png"),
  },
  {
    id: "cockroach",
    title: t("PestInfo.126"),
    heading: t("PestInfo.127"),
    description:
      t("PestInfo.128"),
    image: assetUrl("/images/pests/cockroach-simple-v2.png"),
  },
  {
    id: "lanternfly",
    title: t("PestInfo.129"),
    heading: t("PestInfo.130"),
    description:
      t("PestInfo.131"),
    image: assetUrl("/images/pests/lanternfly-simple-v2.png"),
    products: [{ id: "dajaba-roll-trap", title: t("CompanyPage.034") }, { id: "super-roll-trap", title: t("PestInfo.132") }],
  },
  {
    id: "fly",
    title: t("PestInfo.133"),
    heading: t("PestInfo.134"),
    description:
      t("PestInfo.135"),
    image: assetUrl("/images/pests/fly-simple-v2.png"),
  },
  {
    id: "oak-wilt",
    title: t("PestInfo.136"),
    description:
      t("PestInfo.137"),
    historical: true,
    products: [{ id: "super-roll-trap", title: t("PestInfo.132") }],
  },
];

export default function PestInfo() {
  const [selected, setSelected] = usePageState("pest", "lanternfly", pests.map(pest => pest.id));
  const pest = pests.find((item) => item.id === selected);
  return (
    <main className="min-h-[65vh] bg-white pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <p className="text-sm font-semibold tracking-[0.16em] text-forest">
          PEST INFORMATION
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t("PestInfo.138")}</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">{t("PestInfo.139")}</p>
        <nav aria-label={t("PestInfo.140")} className="mt-8 flex flex-wrap gap-2">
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
                  alt={t("PestInfo.141", {value0: pest.title})}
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
                  <p className="font-semibold text-ink">{t("PestInfo.142")}</p>
                  <p className="mt-2 leading-relaxed text-ink-soft">{t("PestInfo.143")}</p>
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
                      >{t("PestInfo.144")}</h3>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {[
                          ["nymph.jpg", t("PestInfo.145")],
                          [
                            "late-nymph.jpg",
                            t("PestInfo.146"),
                          ],
                          ["adult.jpg", t("PestInfo.147")],
                          ["wings.jpg", t("PestInfo.148")],
                        ].map(([file, alt]) => (
                          <img
                            key={file}
                            src={assetUrl(`/images/pests/lanternfly/${file}`)}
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
                      <p className="rounded-lg bg-[#f7f7f3] p-4 text-sm leading-relaxed text-ink-soft">{t("PestInfo.149")}</p>
                      <section aria-labelledby="oak-damage-photos">
                        <h3
                          id="oak-damage-photos"
                          className="text-xl font-bold text-ink"
                        >{t("PestInfo.150")}</h3>
                        <div className="mt-4 grid grid-cols-3 items-start gap-2 sm:grid-cols-4">
                          {[
                            ["trunk.jpg", t("PestInfo.151")],
                            ["base.jpg", t("PestInfo.152")],
                            ["entry-hole.jpg", t("PestInfo.153")],
                          ].map(([file, alt]) => (
                            <img
                              key={file}
                              src={assetUrl(`/images/pests/oak-wilt/${file}`)}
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
                        >{t("PestInfo.154")}</h3>
                        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                          <table className="w-full min-w-[600px] border-collapse text-sm sm:text-base">
                            <thead className="bg-[#d9e9ec]">
                              <tr>
                                <th
                                  scope="col"
                                  className="border-b border-r border-line px-4 py-3 text-ink"
                                >{t("PestInfo.155")}</th>
                                <th
                                  scope="col"
                                  className="border-b border-line px-4 py-3 text-ink"
                                >{t("PestInfo.156")}</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                [
                                  t("PestInfo.157"),
                                  t("PestInfo.158"),
                                ],
                                [
                                  t("PestInfo.159"),
                                  t("PestInfo.160"),
                                ],
                                [t("PestInfo.161"), t("PestInfo.162")],
                                [t("PestInfo.163"), t("PestInfo.164")],
                                [t("PestInfo.165"), t("PestInfo.166")],
                                [t("PestInfo.167"), t("PestInfo.168")],
                                [
                                  t("PestInfo.169"),
                                  t("PestInfo.170"),
                                ],
                                [
                                  t("PestInfo.171"),
                                  t("PestInfo.172"),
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
                        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{t("PestInfo.173")}</p>
                      </section>
                    </div>
                  )}
                  {pest.products?.length > 0 && (
                    <>
                      <h3 className="mt-8 font-bold text-ink">{t("PestInfo.174")}</h3>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {pest.products.map((product) => (
                          <a
                            key={product.id}
                            href={localePath(`/products/${product.id}`)}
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
