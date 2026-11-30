import type { DailyOrderIntents } from '@mitay/core/analytics'
import { addDays, type DateKey } from '@mitay/core/shared-kernel'

const LAST_30_DAYS_OLDEST_FIRST = [
  2, 0, 3, 5, 7, 9, 4, 1, 3, 2, 4, 8, 11, 6, 0, 2, 3, 5, 9, 12, 5, 3, 4, 2, 6, 10, 13, 7, 4, 3,
]

export function buildOrderIntentsFixture(today: DateKey): DailyOrderIntents[] {
  const lastIndex = LAST_30_DAYS_OLDEST_FIRST.length - 1
  return LAST_30_DAYS_OLDEST_FIRST.map((count, index) => ({ date: addDays(today, index - lastIndex), count })).filter(
    (point) => point.count > 0,
  )
}
