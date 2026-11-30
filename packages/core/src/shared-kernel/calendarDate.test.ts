import { describe, expect, it } from 'vitest'
import { addDays, dayOfWeek, daysBetween, isDateKey, toDateKey } from './calendarDate'

describe('calendarDate', () => {
  it('uses Peru local time to decide the current day', () => {
    expect(toDateKey(new Date('2026-12-01T03:30:00Z'))).toBe('2026-11-30')
    expect(toDateKey(new Date('2026-12-01T05:30:00Z'))).toBe('2026-12-01')
  })

  it('adds days across months and years', () => {
    expect(addDays('2026-11-30', 1)).toBe('2026-12-01')
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28')
  })

  it('counts days between two dates', () => {
    expect(daysBetween('2026-11-30', '2026-12-07')).toBe(7)
    expect(daysBetween('2026-12-07', '2026-11-30')).toBe(-7)
  })

  it('returns the day of the week', () => {
    expect(dayOfWeek('2026-11-30')).toBe(1)
    expect(dayOfWeek('2026-12-06')).toBe(0)
  })

  it('validates date keys', () => {
    expect(isDateKey('2026-02-28')).toBe(true)
    expect(isDateKey('2026-02-30')).toBe(false)
    expect(isDateKey('30/11/2026')).toBe(false)
  })
})
