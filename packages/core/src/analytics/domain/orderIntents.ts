import { addDays, type DateKey } from '../../shared-kernel/calendarDate'

export type DailyOrderIntents = {
  date: DateKey
  count: number
}

export const FREE_PLAN_METRICS_DAYS = 30

export function fillMissingDays(
  points: readonly DailyOrderIntents[],
  today: DateKey,
  days: number = FREE_PLAN_METRICS_DAYS,
): DailyOrderIntents[] {
  const countsByDate = new Map<DateKey, number>()
  for (const point of points) countsByDate.set(point.date, (countsByDate.get(point.date) ?? 0) + Math.max(0, point.count))
  return Array.from({ length: days }, (_, index) => {
    const date = addDays(today, index - days + 1)
    return { date, count: countsByDate.get(date) ?? 0 }
  })
}

export function sumOrderIntents(points: readonly DailyOrderIntents[]): number {
  return points.reduce((total, point) => total + point.count, 0)
}

export function getMaxOrderIntents(points: readonly DailyOrderIntents[]): number {
  return points.reduce((max, point) => Math.max(max, point.count), 0)
}
