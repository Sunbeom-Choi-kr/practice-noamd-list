export type Region = 'ALL' | 'SEOUL' | 'GANGWON' | 'CHUNG' | 'JEON' | 'GYEONG' | 'JEJU'

export type SortKey = 'nomad' | 'cost' | 'internet' | 'safety' | 'liked'

export interface City {
  id: string
  rank: number
  name: string
  nameEn: string
  province: string
  region: Region
  nomad: number
  cost: number
  internet: number
  safety: number
  liked: number
}

export const REGIONS: { id: Region; label: string }[] = [
  { id: 'ALL', label: '전체' },
  { id: 'SEOUL', label: '수도권' },
  { id: 'GANGWON', label: '강원' },
  { id: 'CHUNG', label: '충청' },
  { id: 'JEON', label: '전라' },
  { id: 'GYEONG', label: '경상' },
  { id: 'JEJU', label: '제주' },
]

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'nomad', label: '노마드 점수순' },
  { value: 'cost', label: '생활비 낮은 순' },
  { value: 'internet', label: '인터넷 빠른 순' },
  { value: 'safety', label: '안전 점수 높은 순' },
  { value: 'liked', label: '추천도 높은 순' },
]

// 지역별 배지 스타일(배경/텍스트/테두리)을 정의하는 색상 매핑입니다.
export const REGION_COLORS: Record<Exclude<Region, 'ALL'>, string> = {
  // 수도권(서울/경기) 계열 색상
  SEOUL: 'bg-[oklch(0.65_0.18_250/0.2)] text-[oklch(0.72_0.18_250)] border-[oklch(0.65_0.18_250/0.4)]',
  // 강원권 계열 색상
  GANGWON: 'bg-[oklch(0.60_0.16_155/0.2)] text-[oklch(0.68_0.16_155)] border-[oklch(0.60_0.16_155/0.4)]',
  // 충청권 계열 색상
  CHUNG: 'bg-[oklch(0.68_0.16_70/0.2)] text-[oklch(0.78_0.16_70)] border-[oklch(0.68_0.16_70/0.4)]',
  // 전라권 계열 색상
  JEON: 'bg-[oklch(0.65_0.16_30/0.2)] text-[oklch(0.75_0.16_30)] border-[oklch(0.65_0.16_30/0.4)]',
  // 경상권 계열 색상
  GYEONG: 'bg-[oklch(0.62_0.18_290/0.2)] text-[oklch(0.72_0.18_290)] border-[oklch(0.62_0.18_290/0.4)]',
  // 제주권 계열 색상
  JEJU: 'bg-[oklch(0.68_0.15_185/0.2)] text-[oklch(0.78_0.15_185)] border-[oklch(0.68_0.15_185/0.4)]',
}

export const CITIES: City[] = [
  { id: 'seoul', rank: 1, name: '서울', nameEn: 'Seoul', province: '서울특별시', region: 'SEOUL', nomad: 88, cost: 55, internet: 95, safety: 78, liked: 90 },
  { id: 'busan', rank: 2, name: '부산', nameEn: 'Busan', province: '부산광역시', region: 'GYEONG', nomad: 82, cost: 68, internet: 88, safety: 80, liked: 88 },
  { id: 'jeju', rank: 3, name: '제주시', nameEn: 'Jeju City', province: '제주특별자치도', region: 'JEJU', nomad: 80, cost: 65, internet: 75, safety: 92, liked: 90 },
  { id: 'gangneung', rank: 4, name: '강릉', nameEn: 'Gangneung', province: '강원특별자치도', region: 'GANGWON', nomad: 76, cost: 72, internet: 70, safety: 94, liked: 85 },
  { id: 'jeonju', rank: 5, name: '전주', nameEn: 'Jeonju', province: '전북특별자치도', region: 'JEON', nomad: 74, cost: 75, internet: 72, safety: 93, liked: 84 },
  { id: 'daejeon', rank: 6, name: '대전', nameEn: 'Daejeon', province: '대전광역시', region: 'CHUNG', nomad: 72, cost: 68, internet: 85, safety: 82, liked: 80 },
  { id: 'incheon', rank: 7, name: '인천', nameEn: 'Incheon', province: '인천광역시', region: 'SEOUL', nomad: 70, cost: 62, internet: 90, safety: 80, liked: 76 },
  { id: 'daegu', rank: 8, name: '대구', nameEn: 'Daegu', province: '대구광역시', region: 'GYEONG', nomad: 70, cost: 66, internet: 80, safety: 82, liked: 78 },
  { id: 'gyeongju', rank: 9, name: '경주', nameEn: 'Gyeongju', province: '경상북도', region: 'GYEONG', nomad: 68, cost: 74, internet: 65, safety: 92, liked: 82 },
  { id: 'sokcho', rank: 10, name: '속초', nameEn: 'Sokcho', province: '강원특별자치도', region: 'GANGWON', nomad: 67, cost: 70, internet: 68, safety: 94, liked: 83 },
  { id: 'seogwipo', rank: 11, name: '서귀포', nameEn: 'Seogwipo', province: '제주특별자치도', region: 'JEJU', nomad: 78, cost: 62, internet: 72, safety: 93, liked: 89 },
  { id: 'chuncheon', rank: 12, name: '춘천', nameEn: 'Chuncheon', province: '강원특별자치도', region: 'GANGWON', nomad: 65, cost: 73, internet: 70, safety: 93, liked: 79 },
  { id: 'suwon', rank: 13, name: '수원', nameEn: 'Suwon', province: '경기도', region: 'SEOUL', nomad: 64, cost: 60, internet: 88, safety: 80, liked: 74 },
  { id: 'gwangju', rank: 14, name: '광주', nameEn: 'Gwangju', province: '광주광역시', region: 'JEON', nomad: 63, cost: 67, internet: 78, safety: 83, liked: 75 },
  { id: 'cheongju', rank: 15, name: '청주', nameEn: 'Cheongju', province: '충청북도', region: 'CHUNG', nomad: 61, cost: 69, internet: 75, safety: 84, liked: 73 },
  { id: 'yeosu', rank: 16, name: '여수', nameEn: 'Yeosu', province: '전라남도', region: 'JEON', nomad: 60, cost: 72, internet: 65, safety: 92, liked: 80 },
  { id: 'tongyeong', rank: 17, name: '통영', nameEn: 'Tongyeong', province: '경상남도', region: 'GYEONG', nomad: 58, cost: 74, internet: 62, safety: 91, liked: 78 },
  { id: 'pohang', rank: 18, name: '포항', nameEn: 'Pohang', province: '경상북도', region: 'GYEONG', nomad: 55, cost: 71, internet: 70, safety: 84, liked: 71 },
  { id: 'mokpo', rank: 19, name: '목포', nameEn: 'Mokpo', province: '전라남도', region: 'JEON', nomad: 53, cost: 75, internet: 65, safety: 84, liked: 70 },
  { id: 'wonju', rank: 20, name: '원주', nameEn: 'Wonju', province: '강원특별자치도', region: 'GANGWON', nomad: 52, cost: 72, internet: 68, safety: 85, liked: 70 },
]
