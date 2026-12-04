import { describe, expect, it } from 'vitest'
import { formatRelativeTime } from './formatRelativeTime'

const now = new Date('2026-12-04T17:00:00.000Z')

function ago(milliseconds: number) {
  return new Date(now.getTime() - milliseconds)
}

describe('formatRelativeTime', () => {
  it('says "Ahora" under a minute and for future dates', () => {
    expect(formatRelativeTime(ago(30_000), now)).toBe('Ahora')
    expect(formatRelativeTime(ago(-60_000), now)).toBe('Ahora')
  })

  it('uses minutes and hours within the same day', () => {
    expect(formatRelativeTime(ago(5 * 60_000), now)).toBe('Hace 5 min')
    expect(formatRelativeTime(ago(3 * 3_600_000), now)).toBe('Hace 3 h')
  })

  it('uses days within the week', () => {
    expect(formatRelativeTime(ago(26 * 3_600_000), now)).toBe('Ayer')
    expect(formatRelativeTime(ago(4 * 86_400_000), now)).toBe('Hace 4 días')
  })

  it('falls back to a short date after a week', () => {
    expect(formatRelativeTime(new Date('2026-11-20T15:00:00.000Z'), now)).toMatch(/^20 nov/)
  })
})
