import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const collections = [
  {
    title: "에센셜 워드로브",
    description: "일상의 우아함을 위한 시대를 초월한 아이템",
    image: "/images/collection-1.jpg",
    alt: "클래식 아이템으로 구성된 에센셜 워드로브 컬렉션",
    href: "/collections/essential-wardrobe",
  },
  {
    title: "어반 엣지",
    description: "현대 도시를 위한 컨템포러리 디자인",
    image: "/images/collection-2.jpg",
    alt: "현대적인 실루엣의 어반 엣지 컬렉션",
    href: "/collections/urban-edge",
  },
  {
    title: "아틀리에 셀렉션",
    description: "특별한 순간을 위한 핸드크래프트 럭셔리",
    image: "/images/collection-3.jpg",
    alt: "프리미엄 핸드크래프트 의류로 구성된 아틀리에 셀렉션",
    href: "/collections/atelier-selection",
  },
]

export function CollectionSection() {
  return (
    <section id="collection" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <p
            className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-accent"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Collection
          </p>
          <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
            당신을 위해 엄선된
          </h2>
          <p
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {"각 컬렉션은 현대 패션의 정수를 전달하기 위해 정성껏 디자인하고 정밀하게 제작한 고유한 이야기를 담고 있습니다."}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.title}
              href={collection.href}
              className="group relative flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={collection.image}
                  alt={collection.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-foreground/0 transition-colors duration-500 group-hover:bg-foreground/10" />
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5 text-foreground" />
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-xl font-bold tracking-tight text-foreground">
                  {collection.title}
                </h3>
                <p
                  className="mt-2 text-sm text-muted-foreground"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {collection.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
