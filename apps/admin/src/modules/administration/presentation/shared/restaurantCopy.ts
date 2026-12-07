import type { RestaurantAccountStatus } from '@mitay/core/administration'
import { dateKeyToUtcDate, type DateKey } from '@mitay/core/shared-kernel'

export const restaurantStatusLabels: Record<RestaurantAccountStatus, string> = {
  active: 'Activo',
  suspended: 'Suspendido',
}

const longDateFormatter = new Intl.DateTimeFormat('es-PE', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatAdminDate(date: DateKey): string {
  return longDateFormatter.format(dateKeyToUtcDate(date))
}
