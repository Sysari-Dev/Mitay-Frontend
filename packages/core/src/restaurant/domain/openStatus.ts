import {
  crossesMidnight,
  PERU_UTC_OFFSET_MINUTES,
  timeToMinutes,
  type DayOfWeek,
  type WeeklySchedule,
} from '../../shared-kernel/schedule'

export type RestaurantOpenState = 'open' | 'closed' | 'paused'

export type RestaurantOpenStatus = {
  state: RestaurantOpenState
  changesAt: string | null
}

type OpenStatusInput = {
  schedule: WeeklySchedule
  isOpenManual: boolean
}

const MINUTES_PER_DAY = 24 * 60

export function getRestaurantOpenStatus(
  { schedule, isOpenManual }: OpenStatusInput,
  now: Date,
  utcOffsetMinutes: number = PERU_UTC_OFFSET_MINUTES,
): RestaurantOpenStatus {
  if (!isOpenManual) return { state: 'paused', changesAt: null }
  const local = new Date(now.getTime() + utcOffsetMinutes * 60_000)
  const today = local.getUTCDay() as DayOfWeek
  const yesterday = ((today + 6) % 7) as DayOfWeek
  const minuteOfDay = local.getUTCHours() * 60 + local.getUTCMinutes()

  const rangeFromYesterday = schedule[yesterday].find(
    (range) => crossesMidnight(range) && minuteOfDay < timeToMinutes(range.closes),
  )
  if (rangeFromYesterday) return { state: 'open', changesAt: rangeFromYesterday.closes }

  const currentRange = schedule[today].find((range) => {
    const closes = crossesMidnight(range) ? MINUTES_PER_DAY : timeToMinutes(range.closes)
    return minuteOfDay >= timeToMinutes(range.opens) && minuteOfDay < closes
  })
  if (currentRange) return { state: 'open', changesAt: currentRange.closes }

  const nextRange = schedule[today]
    .filter((range) => timeToMinutes(range.opens) > minuteOfDay)
    .sort((first, second) => timeToMinutes(first.opens) - timeToMinutes(second.opens))[0]
  return { state: 'closed', changesAt: nextRange?.opens ?? null }
}

export function getPublicRestaurantPath(citySlug: string, restaurantSlug: string): string {
  return `/${citySlug}/restaurantes/${restaurantSlug}`
}
