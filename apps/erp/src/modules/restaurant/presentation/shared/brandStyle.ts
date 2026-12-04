import type { CSSProperties } from 'react'
import { getBrandColorContrast } from '@mitay/core/restaurant'

export function getRestaurantInitials(name: string) {
  return name
    .split(/\s+/)
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}

export function getBrandStyle(brandColor: string): CSSProperties | undefined {
  const contrast = getBrandColorContrast(brandColor)
  if (!contrast) return undefined
  const brandVariables = { '--brand-primary': brandColor, '--brand-primary-foreground': contrast.foreground }
  return brandVariables as CSSProperties
}
