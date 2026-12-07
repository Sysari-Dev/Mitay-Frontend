import type { AccountStatus } from '@mitay/core/administration'
import { StatusBadge, type StatusBadgeTone } from '@mitay/ui/molecules/status-badge'
import { accountStatusLabels } from '@/modules/administration/presentation/shared/adminCopy'

const statusTones: Record<AccountStatus, StatusBadgeTone> = {
  active: 'success',
  suspended: 'destructive',
}

export function AccountStatusBadge({ status }: { status: AccountStatus }) {
  return <StatusBadge tone={statusTones[status]}>{accountStatusLabels[status]}</StatusBadge>
}
