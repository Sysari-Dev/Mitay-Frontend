import type { CampaignStatus } from '@mitay/core/campaigns'
import { StatusBadge, type StatusBadgeTone } from '@mitay/ui/molecules/status-badge'
import { campaignStatusLabels } from '@/modules/campaigns/presentation/shared/campaignCopy'

const statusTones: Record<CampaignStatus, StatusBadgeTone> = {
  active: 'success',
  scheduled: 'info',
  expired: 'neutral',
}

export function CampaignStatusBadge({ status, className }: { status: CampaignStatus; className?: string }) {
  return (
    <StatusBadge tone={statusTones[status]} className={className}>
      {campaignStatusLabels[status]}
    </StatusBadge>
  )
}
