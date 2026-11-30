'use client'

import Link from 'next/link'
import { CalendarX2, Megaphone, Plus } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { EmptyState } from '@mitay/ui/molecules/empty-state'
import { CampaignCard } from '@/modules/campaigns/presentation/campaigns/components/CampaignCard'
import type { CampaignsController } from '@/modules/campaigns/presentation/campaigns/hooks/useCampaigns'

const gridClassName = 'grid gap-4 md:grid-cols-2'

const emptyFilterCopy = {
  active: 'No tienes campañas activas en este momento.',
  scheduled: 'No tienes campañas programadas.',
  expired: 'Aún no tienes campañas vencidas.',
}

function CampaignGridSkeleton() {
  return (
    <div aria-hidden className={gridClassName}>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="border-border overflow-hidden rounded-xl border">
          <Skeleton className="aspect-3/1 w-full rounded-none" />
          <div className="flex flex-col gap-2 p-4">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function CampaignGridSection({ campaigns }: { campaigns?: CampaignsController }) {
  if (!campaigns) return <CampaignGridSkeleton />
  if (campaigns.campaigns.length === 0) {
    return (
      <EmptyState
        icon={<Megaphone />}
        title="Anuncia tu primera campaña"
        description="Promociones, fechas especiales o eventos: se muestran en tu carta y se ocultan solas cuando terminan."
        action={
          <Button asChild animated>
            <Link href="/campaigns/new">
              <Plus aria-hidden />
              Crear campaña
            </Link>
          </Button>
        }
      />
    )
  }
  if (campaigns.visibleCampaigns.length === 0 && campaigns.statusFilter !== 'all') {
    return (
      <EmptyState
        icon={<CalendarX2 />}
        title="Nada por aquí"
        description={emptyFilterCopy[campaigns.statusFilter]}
        action={
          <Button variant="outline" color="neutral" onClick={() => campaigns.setStatusFilter('all')}>
            Ver todas
          </Button>
        }
      />
    )
  }
  return (
    <ul className={gridClassName}>
      {campaigns.visibleCampaigns.map((campaign) => (
        <CampaignCard
          key={campaign.id}
          campaign={campaign}
          today={campaigns.today}
          onEndNow={campaigns.endNow}
          onRemove={campaigns.remove}
        />
      ))}
    </ul>
  )
}
