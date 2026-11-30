'use client'

import Link from 'next/link'
import { RotateCw, TriangleAlert } from 'lucide-react'
import type { DateKey } from '@mitay/core/shared-kernel'
import { Button } from '@mitay/ui/atoms/button'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { usePreviewState } from '@/shared/hooks/usePreviewState'
import { CampaignsBody } from '@/modules/campaigns/presentation/campaigns/CampaignsBody'
import { useCampaigns } from '@/modules/campaigns/presentation/campaigns/hooks/useCampaigns'

export function CampaignsContent({ today }: { today: DateKey }) {
  const status = usePreviewState()
  const campaigns = useCampaigns(today, status === 'empty' ? [] : undefined)
  if (status === 'loading') return <CampaignsBody />
  if (status === 'error') {
    return (
      <EmptyState
        tone="destructive"
        icon={<TriangleAlert />}
        title="No pudimos cargar tus campañas"
        description="Revisa tu conexión a internet e inténtalo de nuevo."
        action={
          <Button asChild variant="outline" color="neutral">
            <Link href="/campaigns">
              <RotateCw aria-hidden />
              Reintentar
            </Link>
          </Button>
        }
      />
    )
  }
  return <CampaignsBody campaigns={campaigns} />
}
