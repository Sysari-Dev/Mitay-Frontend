import type { ZoneLevel } from '@mitay/core/administration'

export const zoneLevelLabels: Record<ZoneLevel, string> = {
  region: 'Región',
  province: 'Provincia',
  district: 'Distrito',
}

export function formatCount(count: number, singular: string, plural: string) {
  return `${count} ${count === 1 ? singular : plural}`
}
