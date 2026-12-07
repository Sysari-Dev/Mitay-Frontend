'use client'

import type { DateKey } from '@mitay/core/shared-kernel'
import { ErrorState } from '@mitay/ui/molecules/error-state'
import { usePreviewState } from '@mitay/ui/hooks/use-preview-state'
import { CampaignsBody } from '@/modules/campaigns/presentation/campaigns/CampaignsBody'
import { useCampaigns } from '@/modules/campaigns/presentation/campaigns/hooks/useCampaigns'

export function CampaignsContent({ today }: { today: DateKey }) {
  const status = usePreviewState()
  const campaigns = useCampaigns(today, status === 'empty' ? [] : undefined)
  if (status === 'loading') return <CampaignsBody />
  if (status === 'error') {
    return <ErrorState title="No pudimos cargar tus campañas" />
  }
  return <CampaignsBody campaigns={campaigns} />
}
