export function MarqueeBanner() {
  const items = [
    "10만원 이상 구매 시 무료 배송",
    "매주 새로운 신상품 입고",
    "지속 가능한 패션",
    "프리미엄 품질",
    "장인의 손길로 만든 제품",
  ]

  return (
    <div className="overflow-hidden border-y border-border bg-secondary py-3">
      <div className="animate-marquee flex whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mx-8 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {item}
            <span className="mx-8 text-accent">{"////"}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
