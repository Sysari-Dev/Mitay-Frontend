import type { RestaurantAccountStatus } from '@mitay/core/administration'
import { StatusBadge, type StatusBadgeTone } from '@mitay/ui/molecules/status-badge'
import { restaurantStatusLabels } from '@/modules/administration/presentation/shared/restaurantCopy'

const statusTones: Record<RestaurantAccountStatus, StatusBadgeTone> = {
  active: 'success',
  suspended: 'destructive',
}

export function RestaurantStatusBadge({ status }: { status: RestaurantAccountStatus }) {
  return <StatusBadge tone={statusTones[status]}>{restaurantStatusLabels[status]}</StatusBadge>
}
