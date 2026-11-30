import { PERU_UTC_OFFSET_MINUTES, type DayOfWeek } from './schedule'

export type DateKey = string

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000

function dateKeyToUtc(key: DateKey): number {
  const [year = 0, month = 1, day = 1] = key.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

export function isDateKey(value: string): value is DateKey {
  if (!DATE_KEY_PATTERN.test(value)) return false
  return new Date(dateKeyToUtc(value)).toISOString().slice(0, 10) === value
}

export function toDateKey(now: Date, utcOffsetMinutes: number = PERU_UTC_OFFSET_MINUTES): DateKey {
  return new Date(now.getTime() + utcOffsetMinutes * 60_000).toISOString().slice(0, 10)
}

export function addDays(key: DateKey, days: number): DateKey {
  return new Date(dateKeyToUtc(key) + days * MILLISECONDS_PER_DAY).toISOString().slice(0, 10)
}

export function daysBetween(from: DateKey, to: DateKey): number {
  return Math.round((dateKeyToUtc(to) - dateKeyToUtc(from)) / MILLISECONDS_PER_DAY)
}

export function dayOfWeek(key: DateKey): DayOfWeek {
  return new Date(dateKeyToUtc(key)).getUTCDay() as DayOfWeek
}

export function dateKeyToUtcDate(key: DateKey): Date {
  return new Date(dateKeyToUtc(key))
}
