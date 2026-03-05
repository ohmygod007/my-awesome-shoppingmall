import { Leaf, Heart, Sparkles, Shield } from "lucide-react"

const values = [
  {
    icon: Sparkles,
    title: "프리미엄 품질",
    description:
      "전 세계 신뢰할 수 있는 공급업체로부터 엄선된 최고급 소재로 모든 의류를 제작합니다.",
  },
  {
    icon: Leaf,
    title: "지속 가능한 패션",
    description:
      "유기농 원단부터 책임감 있는 제조 공정까지, 환경 친화적인 방식을 최우선으로 합니다.",
  },
  {
    icon: Heart,
    title: "포용적인 디자인",
    description:
      "모두를 위한 패션. 다양한 사이즈와 스타일로 다양성을 존중하는 디자인을 선보입니다.",
  },
  {
    icon: Shield,
    title: "윤리적 생산",
    description:
      "공정한 임금, 안전한 작업 환경, 투명한 공급망이 저희 제조 철학의 근간입니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <p
            className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary-foreground/60"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Our Values
          </p>
          <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl">
            우리가 추구하는 것
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <div key={value.title} className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary-foreground/20">
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-primary-foreground">
                  {value.title}
                </h3>
                <p
                  className="mt-3 text-sm leading-relaxed text-primary-foreground/60"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {value.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
