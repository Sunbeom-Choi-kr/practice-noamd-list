'use client'

import { useState } from 'react'
import { Instagram, Send, Github, CheckCircle, AlertCircle } from 'lucide-react'

function XLogoIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <path d="M18.244 2H21.5l-7.11 8.128L22 22h-5.956l-4.665-6.104L6.04 22H2.78l7.605-8.694L2 2h6.108l4.217 5.57L18.244 2zm-1.14 18.043h1.803L7.13 3.86H5.193l11.91 16.183z" />
    </svg>
  )
}

export function SiteFooter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const isValidEmail = (val: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      setErrorMsg('이메일을 입력해 주세요.')
      setStatus('error')
      return
    }
    if (!isValidEmail(email)) {
      setErrorMsg('올바른 이메일 형식을 입력해 주세요.')
      setStatus('error')
      return
    }
    // Simulate success (Mailchimp/Stibee integration goes here)
    setStatus('success')
    setErrorMsg('')
  }

  return (
    <footer className="border-t border-border bg-card" aria-label="푸터">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl" aria-hidden="true">🇰🇷</span>
              <span className="text-lg font-black text-foreground">코리아 노마드 리스트</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
              대한민국 최초의 국내 디지털 노마드·원격근무자를 위한 도시 탐색 플랫폼입니다. 전국 주요 도시의 노마드 적합도를 데이터 기반으로 시각화합니다.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3 mt-1">
              {[
                { icon: Instagram, label: '인스타그램', href: 'https://www.youtube.com' },
                { icon: Send, label: '텔레그램', href: 'https://www.youtube.com' },
                { icon: XLogoIcon, label: 'X', href: 'https://www.youtube.com' },
                { icon: Github, label: 'GitHub', href: 'https://www.youtube.com' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">
              서비스
            </h3>
            <nav aria-label="서비스 링크">
              <ul className="flex flex-col gap-2">
                {['서비스 소개', '이용약관', '개인정보처리방침', '파트너 문의'].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">
              뉴스레터
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              새로운 도시 소식과 워케이션 트렌드를 받아보세요.
            </p>

            {status === 'success' ? (
              <div className="flex items-center gap-2 rounded-lg border border-[oklch(0.70_0.17_155/0.4)] bg-[oklch(0.70_0.17_155/0.1)] px-4 py-3">
                <CheckCircle className="size-4 text-[oklch(0.70_0.17_155)] shrink-0" aria-hidden="true" />
                <span className="text-sm text-[oklch(0.70_0.17_155)] font-medium">구독이 완료되었습니다!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate>
                <div
                  className={`flex overflow-hidden rounded-lg border transition-colors ${
                    status === 'error' ? 'border-destructive' : 'border-border focus-within:border-primary'
                  }`}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (status === 'error') setStatus('idle')
                    }}
                    placeholder="your@email.com"
                    className="flex-1 bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                    aria-label="뉴스레터 이메일 입력"
                    aria-describedby={status === 'error' ? 'email-error' : undefined}
                    aria-invalid={status === 'error'}
                  />
                  <button
                    type="submit"
                    className="shrink-0 bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    구독
                  </button>
                </div>
                {status === 'error' && (
                  <div id="email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive" role="alert">
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © 2025 코리아 노마드 리스트. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            도시 데이터는 공공 데이터 및 커뮤니티 설문을 기반으로 산정한 추정치입니다.
          </p>
        </div>
      </div>
    </footer>
  )
}
