import type { CampaignStatus } from '@mitay/core/campaigns'
import { cn } from '@mitay/ui/lib/utils'
import { campaignStatusLabels } from '@/modules/campaigns/presentation/shared/campaignCopy'

const dotClassNames: Record<CampaignStatus, string> = {
  active: 'bg-success',
  scheduled: 'bg-info',
  expired: 'bg-muted-foreground',
}

export function CampaignStatusBadge({ status, className }: { status: CampaignStatus; className?: string }) {
  return (
    <span
      className={cn(
        'bg-background text-foreground border-border inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
        className,
      )}
    >
      <span aria-hidden className={cn('size-2 rounded-full', dotClassNames[status])} />
      {campaignStatusLabels[status]}
    </span>
  )
}
