"use client"

import { ChevronDown } from "lucide-react"
import { ShaderAnimation } from "@/components/ui/shader-animation"

interface HeroSectionProps {
  onScrollToGrid: () => void
}

export function HeroSection({ onScrollToGrid }: HeroSectionProps) {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      aria-label="히어로 섹션"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <ShaderAnimation />
      </div>
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-8 px-6 py-24 text-center">
        <span className="rounded-full border border-white/25 bg-black/30 px-4 py-2 text-sm font-semibold tracking-wide text-white backdrop-blur">
          Korea Nomad List
        </span>
        <h1 className="text-balance text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
          한국형 디지털 노마드 리스트
        </h1>
        <p className="max-w-2xl text-pretty text-base text-white/85 md:text-lg">
          대한민국 원격 근무 도시를 인터랙티브한 히어로 섹션과 함께 탐색해 보세요.
        </p>
        <button
          onClick={onScrollToGrid}
          className="rounded-xl border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-bold text-white shadow-lg backdrop-blur transition-all hover:scale-105 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          도시 탐색하기
        </button>
      </div>

      <div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 animate-bounce cursor-pointer flex-col items-center gap-1 text-white/80 transition-colors hover:text-white"
        onClick={onScrollToGrid}
        role="button"
        aria-label="아래로 스크롤"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onScrollToGrid()}
      >
        <span className="text-xs tracking-widest">SCROLL</span>
        <ChevronDown className="size-5" />
      </div>
    </section>
  )
}
