"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "브랜드 스토리", hash: "story" },
  { label: "컬렉션", hash: "collection" },
  { label: "가치관", hash: "values" },
  { label: "문의", hash: "contact" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"

  function getHref(hash: string) {
    return isHome ? `#${hash}` : `/#${hash}`
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <Link href="/" className="font-sans text-2xl font-bold tracking-widest text-foreground">
          MAISON
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <li key={link.hash}>
              <a
                href={getHref(link.hash)}
                className="text-sm font-medium tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={getHref("contact")}
          className="hidden rounded-sm bg-primary px-6 py-2.5 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-80 md:inline-block"
          style={{ fontFamily: "var(--font-body)" }}
        >
          지금 쇼핑하기
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-foreground md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-border bg-background px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <li key={link.hash}>
                <a
                  href={getHref(link.hash)}
                  className="text-lg font-medium text-foreground"
                  style={{ fontFamily: "var(--font-body)" }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={getHref("contact")}
                className="inline-block rounded-sm bg-primary px-6 py-2.5 text-sm font-medium tracking-wide text-primary-foreground"
                style={{ fontFamily: "var(--font-body)" }}
                onClick={() => setIsOpen(false)}
              >
                지금 쇼핑하기
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
