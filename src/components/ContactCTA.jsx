import { Phone } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/data/site"

export default function ContactCTA() {
  return (
    <section id="contact" className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-content flex-col items-start gap-8 px-5 py-16 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-20">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-ink lg:text-4xl">
            제품 상담이 필요하신가요?
          </h2>
          <p className="mt-4 text-lg text-ink-soft lg:text-xl">
            현장과 대상 해충을 알려주시면 맞는 제품을 안내해 드립니다.
          </p>
        </div>
        <a
          href={site.phoneHref}
          className={buttonVariants({ variant: "primary", size: "lg", className: "shrink-0" })}
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          전화 상담
        </a>
      </div>
    </section>
  )
}
