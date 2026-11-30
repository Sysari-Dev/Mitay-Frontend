import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Button } from '@mitay/ui/atoms/button'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import type { CampaignsController } from '@/modules/campaigns/presentation/campaigns/hooks/useCampaigns'
import { CampaignFiltersSection } from '@/modules/campaigns/presentation/campaigns/sections/CampaignFiltersSection'
import { CampaignGridSection } from '@/modules/campaigns/presentation/campaigns/sections/CampaignGridSection'

function formatSummary(campaigns: CampaignsController) {
  const { active, scheduled } = campaigns.counts
  if (active === 0 && scheduled === 0) return 'No tienes campañas en curso'
  const activeText = active === 1 ? '1 activa' : `${active} activas`
  const scheduledText = scheduled === 1 ? '1 programada' : `${scheduled} programadas`
  return `${activeText} y ${scheduledText}`
}

export function CampaignsBody({ campaigns }: { campaigns?: CampaignsController }) {
  const hasCampaigns = !campaigns || campaigns.campaigns.length > 0
  return (
    <div aria-busy={!campaigns} className="flex flex-col gap-6">
      {!campaigns && (
        <span role="status" className="sr-only">
          Cargando campañas
        </span>
      )}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Campañas</h1>
          {campaigns ? (
            <p className="text-muted-foreground">{formatSummary(campaigns)}</p>
          ) : (
            <Skeleton className="h-5 w-48" />
          )}
        </div>
        {hasCampaigns && (
          <Button asChild animated className="w-full sm:w-auto">
            <Link href="/campaigns/new">
              <Plus aria-hidden />
              Nueva campaña
            </Link>
          </Button>
        )}
      </header>
      {hasCampaigns && <CampaignFiltersSection campaigns={campaigns} />}
      <CampaignGridSection campaigns={campaigns} />
    </div>
  )
}
