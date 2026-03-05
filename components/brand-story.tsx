import Image from "next/image"

export function BrandStory() {
  return (
    <section id="story" className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-24">
          {/* Image */}
          <div className="relative flex-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/images/about-story.jpg"
                alt="메종 아틀리에 작업 공간"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col">
            <p
              className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-accent"
              style={{ fontFamily: "var(--font-body)" }}
            >
              브랜드 스토리
            </p>
            <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
              패션과 예술이
              <br />
              만나는 곳
            </h2>
            <div className="mt-8 space-y-6" style={{ fontFamily: "var(--font-body)" }}>
              <p className="text-base leading-relaxed text-muted-foreground">
                {"2015년 서울에서 탄생한 메종은 트렌드를 초월하는 옷을 만들고자 하는 열정에서 시작되었습니다. 창립자는 진정한 스타일이란 시대를 초월하는 디자인과 현대적인 감성의 완벽한 조화에 있다고 믿었습니다."}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {"저희 컬렉션의 모든 제품은 세심한 디테일, 프리미엄 소재, 그리고 사람과 지구를 존중하는 지속 가능한 장인 정신을 바탕으로 정성스럽게 디자인됩니다."}
              </p>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-12">
              <div>
                <p className="text-3xl font-bold text-foreground">150+</p>
                <p className="mt-1 text-sm text-muted-foreground" style={{ fontFamily: "var(--font-body)" }}>
                  고유 디자인
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">50K+</p>
                <p className="mt-1 text-sm text-muted-foreground" style={{ fontFamily: "var(--font-body)" }}>
                  만족한 고객
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">12</p>
                <p className="mt-1 text-sm text-muted-foreground" style={{ fontFamily: "var(--font-body)" }}>
                  플래그십 스토어
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
