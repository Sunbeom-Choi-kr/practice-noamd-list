'use client'

import { useRef, useState, useMemo } from 'react'
import { HeroSection } from '@/components/hero-section'
import { FilterBar } from '@/components/filter-bar'
import { CityGrid } from '@/components/city-grid'
import { CITIES, type Region, type SortKey } from '@/lib/cities'

export default function HomePage() {
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeRegion, setActiveRegion] = useState<Region>('ALL')
  const [sortKey, setSortKey] = useState<SortKey>('nomad')

  const handleScrollToGrid = () => {
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const filteredAndSorted = useMemo(() => {
    let list = activeRegion === 'ALL' ? CITIES : CITIES.filter((c) => c.region === activeRegion)

    list = [...list].sort((a, b) => {
      switch (sortKey) {
        case 'nomad':
          return b.nomad - a.nomad
        case 'cost':
          // Lower cost is better — sort ascending
          return a.cost - b.cost
        case 'internet':
          return b.internet - a.internet
        case 'safety':
          return b.safety - a.safety
        case 'liked':
          return b.liked - a.liked
        default:
          return 0
      }
    })

    return list
  }, [activeRegion, sortKey])

  return (
    <main>
      {/* Hero */}
      <HeroSection onScrollToGrid={handleScrollToGrid} />

      {/* Filter + Grid */}
      <div ref={gridRef}>
        <FilterBar
          activeRegion={activeRegion}
          sortKey={sortKey}
          filteredCount={filteredAndSorted.length}
          onRegionChange={(r) => {
            setActiveRegion(r)
          }}
          onSortChange={setSortKey}
        />

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-black text-foreground sm:text-3xl">
                {activeRegion === 'ALL' ? '전체 도시' : (() => {
                  const labels: Record<Exclude<Region, 'ALL'>, string> = {
                    SEOUL: '수도권', GANGWON: '강원', CHUNG: '충청',
                    JEON: '전라', GYEONG: '경상', JEJU: '제주',
                  }
                  return labels[activeRegion as Exclude<Region, 'ALL'>]
                })()} 탐색
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                원격근무자를 위한 최적의 도시를 찾아보세요
              </p>
            </div>
            <span className="hidden sm:block text-sm text-muted-foreground">
              총 <strong className="text-foreground">{filteredAndSorted.length}</strong>개 도시
            </span>
          </div>
          <CityGrid cities={filteredAndSorted} />
        </section>
      </div>
    </main>
  )
}
