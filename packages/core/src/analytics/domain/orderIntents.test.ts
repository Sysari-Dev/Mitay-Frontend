import { describe, expect, it } from 'vitest'
import { fillMissingDays, getMaxOrderIntents, sumOrderIntents } from './orderIntents'

const today = '2026-11-30'

describe('fillMissingDays', () => {
  it('returns exactly 30 days ending today, oldest first', () => {
    const days = fillMissingDays([], today)
    expect(days).toHaveLength(30)
    expect(days[0]).toEqual({ date: '2026-11-01', count: 0 })
    expect(days.at(-1)).toEqual({ date: today, count: 0 })
  })

  it('keeps known counts, fills gaps with zero and ignores days out of range', () => {
    const days = fillMissingDays(
      [
        { date: '2026-11-30', count: 4 },
        { date: '2026-11-28', count: 2 },
        { date: '2026-10-15', count: 9 },
      ],
      today,
      3,
    )
    expect(days).toEqual([
      { date: '2026-11-28', count: 2 },
      { date: '2026-11-29', count: 0 },
      { date: '2026-11-30', count: 4 },
    ])
  })

  it('adds duplicated days and never shows negative counts', () => {
    const days = fillMissingDays(
      [
        { date: today, count: 2 },
        { date: today, count: 3 },
        { date: '2026-11-29', count: -1 },
      ],
      today,
      2,
    )
    expect(days).toEqual([
      { date: '2026-11-29', count: 0 },
      { date: today, count: 5 },
    ])
  })
})

describe('sumOrderIntents and getMaxOrderIntents', () => {
  const points = [
    { date: '2026-11-29', count: 3 },
    { date: today, count: 7 },
  ]

  it('adds all the days', () => {
    expect(sumOrderIntents(points)).toBe(10)
    expect(sumOrderIntents([])).toBe(0)
  })

  it('finds the busiest day count', () => {
    expect(getMaxOrderIntents(points)).toBe(7)
    expect(getMaxOrderIntents([])).toBe(0)
  })
})
