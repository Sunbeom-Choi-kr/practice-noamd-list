import type { Metadata } from 'next'
import { Noto_Sans_KR } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto-kr',
})

export const metadata: Metadata = {
  title: '코리아 노마드 리스트 — 대한민국 어디서든, 나만의 워케이션을',
  description:
    '전국 20개 도시의 노마드 점수, 생활비, 인터넷 속도, 안전 지수를 한눈에 비교하세요. 대한민국 최초 디지털 노마드·원격근무자를 위한 도시 탐색 플랫폼.',
  generator: 'v0.app',
  keywords: ['워케이션', '디지털 노마드', '원격근무', '한국 도시', '코워킹', '노마드 점수'],
  openGraph: {
    title: '코리아 노마드 리스트',
    description: '대한민국 어디서든, 나만의 워케이션을 찾아보세요.',
    type: 'website',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '코리아 노마드 리스트',
    description: '대한민국 어디서든, 나만의 워케이션을 찾아보세요.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`bg-background ${notoSansKr.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <main className="flex-1">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
