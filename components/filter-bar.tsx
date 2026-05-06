'use client'

import { ChevronDown } from 'lucide-react'
import { REGIONS, SORT_OPTIONS, type Region, type SortKey } from '@/lib/cities'

interface FilterBarProps {
  activeRegion: Region
  sortKey: SortKey
  filteredCount: number
  onRegionChange: (region: Region) => void
  onSortChange: (sort: SortKey) => void
}

export function FilterBar({
  activeRegion,
  sortKey,
  filteredCount,
  onRegionChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div
      className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md"
      role="navigation"
      aria-label="도시 필터"
    >
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Region tabs */}
          <div
            className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none"
            role="tablist"
            aria-label="지역 필터"
          >
            {REGIONS.map((region) => {
              const isActive = activeRegion === region.id
              return (
                <button
                  key={region.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onRegionChange(region.id)}
                  className={`shrink-0 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {region.label}
                </button>
              )
            })}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-muted-foreground hidden sm:block">
              {filteredCount}개 도시
            </span>
            {/* Sort dropdown */}
            <div className="relative">
              <select
                value={sortKey}
                onChange={(e) => onSortChange(e.target.value as SortKey)}
                className="appearance-none rounded-lg border border-border bg-card px-4 py-2 pr-8 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
                aria-label="정렬 기준 선택"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
