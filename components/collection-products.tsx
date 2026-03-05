"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react"
import type { Product } from "@/lib/collections-data"

type SortOption = "default" | "price-asc" | "price-desc" | "newest"

const SORT_LABELS: Record<SortOption, string> = {
  default: "기본 정렬",
  "price-asc": "낮은 가격순",
  "price-desc": "높은 가격순",
  newest: "신상품순",
}

const PRICE_RANGES = [
  { label: "전체 가격", min: 0, max: Infinity },
  { label: "10만원 이하", min: 0, max: 100000 },
  { label: "10만원 ~ 30만원", min: 100000, max: 300000 },
  { label: "30만원 ~ 60만원", min: 300000, max: 600000 },
  { label: "60만원 이상", min: 600000, max: Infinity },
]

function formatPrice(price: number) {
  return price.toLocaleString("ko-KR") + "원"
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-secondary">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span
              className="inline-block rounded-sm bg-foreground px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-background"
              style={{ fontFamily: "var(--font-body)" }}
            >
              NEW
            </span>
          )}
          {product.isSale && (
            <span
              className="inline-block rounded-sm bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground"
              style={{ fontFamily: "var(--font-body)" }}
            >
              SALE
            </span>
          )}
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-foreground/0 transition-colors duration-500 group-hover:bg-foreground/10" />
        {/* Quick info on hover */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-background/95 px-4 py-3 backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0">
          <p
            className="text-xs text-muted-foreground"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {product.sizes.join(" / ")}
          </p>
          <div className="mt-1.5 flex gap-2">
            {product.colors.map((color) => (
              <span
                key={color}
                className="text-xs text-muted-foreground"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {color}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-1">
        <span
          className="text-xs font-medium uppercase tracking-widest text-accent"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {product.category}
        </span>
        <h3 className="text-base font-bold tracking-tight text-foreground">
          {product.name}
        </h3>
        <p
          className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {product.description}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-base font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span
              className="text-sm text-muted-foreground line-through"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export function CollectionProducts({ products, categories }: { products: Product[]; categories: string[] }) {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("전체")
  const [selectedPriceRange, setSelectedPriceRange] = useState(0)
  const [sortBy, setSortBy] = useState<SortOption>("default")
  const [isSortOpen, setIsSortOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]

    // Search
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    // Category
    if (selectedCategory !== "전체") {
      result = result.filter((p) => p.category === selectedCategory)
    }

    // Price
    const range = PRICE_RANGES[selectedPriceRange]
    result = result.filter((p) => p.price >= range.min && p.price <= range.max)

    // Sort
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
    }

    return result
  }, [products, search, selectedCategory, selectedPriceRange, sortBy])

  const hasActiveFilters =
    search.trim() !== "" || selectedCategory !== "전체" || selectedPriceRange !== 0

  function clearFilters() {
    setSearch("")
    setSelectedCategory("전체")
    setSelectedPriceRange(0)
    setSortBy("default")
  }

  return (
    <div>
      {/* Filter Bar */}
      <div className="mb-8 border-b border-border pb-6">
        {/* Search + Sort row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="상품명, 설명, 카테고리 검색..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-sm border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              style={{ fontFamily: "var(--font-body)" }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Filter toggle (mobile) */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary sm:hidden"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <SlidersHorizontal className="h-4 w-4" />
              필터
              {hasActiveFilters && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                  !
                </span>
              )}
            </button>

            {/* Sort dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {SORT_LABELS[sortBy]}
                <ChevronDown className={`h-4 w-4 transition-transform ${isSortOpen ? "rotate-180" : ""}`} />
              </button>
              {isSortOpen && (
                <div className="absolute right-0 top-full z-20 mt-1 w-44 rounded-sm border border-border bg-background shadow-lg">
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => { setSortBy(key); setIsSortOpen(false) }}
                      className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-secondary ${sortBy === key ? "font-bold text-foreground" : "text-muted-foreground"}`}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {SORT_LABELS[key]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Result count */}
            <span
              className="hidden text-sm text-muted-foreground sm:inline"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {filtered.length}개 상품
            </span>
          </div>
        </div>

        {/* Category + Price filters (desktop: always visible, mobile: collapsible) */}
        <div className={`mt-4 flex flex-col gap-4 sm:flex-row sm:items-center ${!isFilterOpen ? "hidden sm:flex" : "flex"}`}>
          {/* Category */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  selectedCategory === cat
                    ? "bg-foreground text-background"
                    : "border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden h-4 w-px bg-border sm:block" />

          {/* Price range */}
          <div className="flex flex-wrap gap-2">
            {PRICE_RANGES.map((range, idx) => (
              <button
                key={range.label}
                onClick={() => setSelectedPriceRange(idx)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  selectedPriceRange === idx
                    ? "bg-accent text-accent-foreground"
                    : "border border-border text-muted-foreground hover:border-accent hover:text-foreground"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {range.label}
              </button>
            ))}
          </div>

          {/* Clear filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-xs text-accent underline underline-offset-4 hover:opacity-80"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <X className="h-3 w-3" />
              필터 초기화
            </button>
          )}
        </div>

        {/* Mobile result count */}
        <p
          className="mt-3 text-sm text-muted-foreground sm:hidden"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {filtered.length}개 상품
        </p>
      </div>

      {/* Product Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-24 text-center">
          <p className="text-4xl font-bold text-border">—</p>
          <p className="mt-4 text-lg font-bold text-foreground">검색 결과가 없습니다</p>
          <p
            className="mt-2 text-sm text-muted-foreground"
            style={{ fontFamily: "var(--font-body)" }}
          >
            다른 검색어나 필터 조건을 시도해보세요.
          </p>
          <button
            onClick={clearFilters}
            className="mt-6 rounded-sm bg-primary px-6 py-2.5 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-80"
            style={{ fontFamily: "var(--font-body)" }}
          >
            필터 초기화
          </button>
        </div>
      )}
    </div>
  )
}
