"use client"

import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    label: "주소",
    value: "서울특별시 강남구 강남대로 123",
  },
  {
    icon: Phone,
    label: "전화",
    value: "+82 2-1234-5678",
  },
  {
    icon: Mail,
    label: "이메일",
    value: "hello@maison.co.kr",
  },
  {
    icon: Clock,
    label: "운영 시간",
    value: "월 - 토, 오전 10:00 - 오후 9:00",
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-16 lg:flex-row lg:gap-24">
          {/* Left side: Info */}
          <div className="flex flex-1 flex-col">
            <p
              className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-accent"
              style={{ fontFamily: "var(--font-body)" }}
            >
              문의
            </p>
            <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
              {"함께 연결해요"}
            </h2>
            <p
              className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {"컬렉션에 대한 궁금한 점이 있으시거나 더 알고 싶으신가요? 언제든지 방문하시거나 연락해 주세요. 항상 환영합니다."}
            </p>
            <div className="mt-12 space-y-8">
              {contactInfo.map((info) => {
                const Icon = info.icon
                return (
                  <div key={info.label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary">
                      <Icon className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground" style={{ fontFamily: "var(--font-body)" }}>
                        {info.label}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground" style={{ fontFamily: "var(--font-body)" }}>
                        {info.value}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right side: Form */}
          <div className="flex flex-1 flex-col">
            <form
              className="flex flex-col gap-6"
              onSubmit={(e) => e.preventDefault()}
              style={{ fontFamily: "var(--font-body)" }}
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-foreground">
                    성
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    className="rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                    placeholder="성을 입력하세요"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-foreground">
                    이름
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    className="rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                    placeholder="이름을 입력하세요"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  이메일
                </label>
                <input
                  id="email"
                  type="email"
                  className="rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  placeholder="이메일을 입력하세요"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  메시지
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="resize-none rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  placeholder="찾고 계신 것을 알려주세요..."
                />
              </div>
              <button
                type="submit"
                className="mt-2 self-start rounded-sm bg-primary px-8 py-3.5 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-80"
              >
                메시지 보내기
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
