'use client'

import { MapPin, Wifi, ShieldCheck, ThumbsUp, Banknote, Star } from 'lucide-react'
import { REGION_COLORS, type City, type Region } from '@/lib/cities'

const REGION_LABELS: Record<Exclude<Region, 'ALL'>, string> = {
  SEOUL: '수도권',
  GANGWON: '강원',
  CHUNG: '충청',
  JEON: '전라',
  GYEONG: '경상',
  JEJU: '제주',
}

function ScoreBar({
  icon,
  label,
  value,
  invert = false,
}: {
  icon: React.ReactNode
  label: string
  value: number
  invert?: boolean
}) {
  // For "cost": lower is better (invert=true) → higher value = greener
  const displayValue = invert ? 100 - value + 20 : value
  const clampedDisplay = Math.min(100, Math.max(0, displayValue))

  const color =
    clampedDisplay >= 75
      ? 'bg-[oklch(0.70_0.17_155)]'
      : clampedDisplay >= 50
      ? 'bg-[oklch(0.75_0.17_85)]'
      : 'bg-[oklch(0.62_0.20_25)]'

  const textValue = invert ? `${value}점` : `${value}점`

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-3.5 shrink-0">{icon}</span>
          <span>{label}</span>
        </div>
        <span className="text-xs font-semibold text-foreground">{textValue}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${value}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${label} ${textValue}`}
        />
      </div>
    </div>
  )
}

interface CityCardProps {
  city: City
  rank: number
}

export function CityCard({ city, rank }: CityCardProps) {
  const regionClass = REGION_COLORS[city.region as Exclude<Region, 'ALL'>] ?? ''
  const cityImagePath = `/city/${city.id}.jpg`

  return (
    <article
      className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:scale-[1.025] hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 cursor-pointer"
      aria-label={`${city.name} 도시 카드`}
    >
      {/* City image placeholder with gradient */}
      <div className="relative h-44 overflow-hidden bg-muted">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{
            backgroundImage: `url('${cityImagePath}'), linear-gradient(135deg, oklch(0.20 0.04 240), oklch(0.15 0.03 200))`,
            backgroundSize: 'cover',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" aria-hidden="true" />

        {/* Rank badge */}
        <div className="absolute left-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/80 text-sm font-black text-primary backdrop-blur-sm border border-primary/30">
          {rank}
        </div>

        {/* Region tag */}
        <div className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 text-xs font-semibold backdrop-blur-sm ${regionClass}`}>
          {REGION_LABELS[city.region as Exclude<Region, 'ALL'>]}
        </div>

        {/* City name overlay */}
        <div className="absolute bottom-3 left-4 right-4">
          <h2 className="text-lg font-black leading-tight text-foreground">
            {city.name}
          </h2>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
            <MapPin className="size-3 shrink-0" aria-hidden="true" />
            <span>{city.nameEn} · {city.province}</span>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="flex flex-col gap-2.5 p-4">
        <ScoreBar
          icon={<Star className="size-3.5" />}
          label="노마드 점수"
          value={city.nomad}
        />
        <ScoreBar
          icon={<Banknote className="size-3.5" />}
          label="생활비"
          value={city.cost}
          invert
        />
        <ScoreBar
          icon={<Wifi className="size-3.5" />}
          label="인터넷"
          value={city.internet}
        />
        <ScoreBar
          icon={<ThumbsUp className="size-3.5" />}
          label="추천도"
          value={city.liked}
        />
        <ScoreBar
          icon={<ShieldCheck className="size-3.5" />}
          label="안전"
          value={city.safety}
        />
      </div>
    </article>
  )
}
