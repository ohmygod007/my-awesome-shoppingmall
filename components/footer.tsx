const footerLinks = {
  쇼핑: ["신상품", "베스트셀러", "드레스", "아우터", "액세서리"],
  회사: ["회사 소개", "채용", "보도자료", "지속가능성", "파트너"],
  고객지원: ["자주 묻는 질문", "배송", "반품", "사이즈 가이드", "문의"],
}

const socialLinks = ["Instagram", "Facebook", "Pinterest", "Twitter"]

export function Footer() {
  return (
    <footer className="bg-primary py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-24">
          {/* Brand */}
          <div className="flex flex-col lg:max-w-xs">
            <a href="#" className="font-sans text-2xl font-bold tracking-widest text-primary-foreground">
              MAISON
            </a>
            <p
              className="mt-4 text-sm leading-relaxed text-primary-foreground/50"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {"2015년부터 현대적인 우아함을 정의해온 메종. 현대인을 위한 패션을 선보입니다."}
            </p>
            <div className="mt-8 flex gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm text-primary-foreground/50 transition-colors hover:text-primary-foreground"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-sm font-bold tracking-wide text-primary-foreground">
                  {category}
                </h4>
                <ul className="mt-6 flex flex-col gap-4">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-primary-foreground/50 transition-colors hover:text-primary-foreground"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 sm:flex-row">
          <p
            className="text-xs text-primary-foreground/40"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {"© 2026 MAISON. 모든 권리 보유."}
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-primary-foreground/40 hover:text-primary-foreground/60"
              style={{ fontFamily: "var(--font-body)" }}
            >
              개인정보처리방침
            </a>
            <a
              href="#"
              className="text-xs text-primary-foreground/40 hover:text-primary-foreground/60"
              style={{ fontFamily: "var(--font-body)" }}
            >
              이용약관
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
