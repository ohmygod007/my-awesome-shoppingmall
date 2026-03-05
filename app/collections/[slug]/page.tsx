import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CollectionProducts } from "@/components/collection-products"
import { getCollectionBySlug, getAllCategories, collections } from "@/lib/collections-data"

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)
  if (!collection) return {}
  return {
    title: `${collection.title} — MAISON`,
    description: collection.description,
  }
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)

  if (!collection) notFound()

  const categories = getAllCategories(collection.products)

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20">
        {/* Hero Banner */}
        <section className="relative h-72 overflow-hidden md:h-96">
          <Image
            src={collection.image}
            alt={collection.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p
              className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-primary-foreground/70"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Collection
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl">
              {collection.title}
            </h1>
            <p
              className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {collection.longDescription}
            </p>
          </div>
        </section>

        {/* Breadcrumb */}
        <div className="border-b border-border bg-background">
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-3 lg:px-8">
            <Link
              href="/#collection"
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <ArrowLeft className="h-4 w-4" />
              컬렉션으로 돌아가기
            </Link>
            <span className="text-muted-foreground">/</span>
            <span
              className="text-sm font-medium text-foreground"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {collection.title}
            </span>
          </div>
        </div>

        {/* Products Section */}
        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <CollectionProducts
              products={collection.products}
              categories={categories}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
