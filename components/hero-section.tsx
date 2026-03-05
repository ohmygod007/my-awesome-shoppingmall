import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 lg:flex-row lg:gap-16 lg:px-8 lg:py-0">
        {/* Text Content */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <p
            className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground"
            style={{ fontFamily: "var(--font-body)" }}
          >
            2026 봄 / 여름
          </p>
          <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl">
            시대를 초월한
            <br />
            우아함,
            <br />
            현대적인 스타일
          </h1>
          <p
            className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {"패션과 예술이 만나는 세계를 경험하세요. 메종은 현대적인 우아함을 정의하는 엄선된 컬렉션을 선보입니다."}
          </p>
          <div className="mt-10 flex items-center gap-6">
            <a
              href="#collection"
              className="group flex items-center gap-3 rounded-sm bg-primary px-8 py-3.5 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-80"
              style={{ fontFamily: "var(--font-body)" }}
            >
              컬렉션 보기
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#story"
              className="text-sm font-medium tracking-wide text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
              style={{ fontFamily: "var(--font-body)" }}
            >
              브랜드 스토리
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mt-16 flex-1 lg:mt-0">
          <div className="relative aspect-[3/4] w-full max-w-lg overflow-hidden">
            <Image
              src="/images/hero-fashion.jpg"
              alt="메종 최신 컬렉션을 착용한 모델"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden bg-accent px-8 py-6 lg:block">
            <p className="text-3xl font-bold text-accent-foreground">10+</p>
            <p className="text-sm font-medium tracking-wide text-accent-foreground/80" style={{ fontFamily: "var(--font-body)" }}>
              년의 장인 정신
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
