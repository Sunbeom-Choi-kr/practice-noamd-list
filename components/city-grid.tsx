'use client'

import { useState } from 'react'
import { CityCard } from './city-card'
import { type City } from '@/lib/cities'

const PAGE_SIZE = 15

interface CityGridProps {
  cities: City[]
}

export function CityGrid({ cities }: CityGridProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const visibleCities = cities.slice(0, visibleCount)
  const hasMore = visibleCount < cities.length

  return (
    <section aria-label="도시 목록">
      {cities.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
          <span className="text-4xl" aria-hidden="true">🔍</span>
          <p className="text-lg font-semibold text-foreground">검색 결과가 없습니다</p>
          <p className="text-sm text-muted-foreground">다른 지역이나 정렬 기준을 선택해 보세요</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {visibleCities.map((city, idx) => (
              <CityCard key={city.id} city={city} rank={idx + 1} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 flex justify-center">
              <button
                onClick={() => setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, cities.length))}
                className="rounded-xl border border-border bg-card px-8 py-3 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                더 보기 ({cities.length - visibleCount}개 남음)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
