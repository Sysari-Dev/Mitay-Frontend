'use client'

import type { CampaignStatusFilter } from '@mitay/core/campaigns'
import { Skeleton } from '@mitay/ui/atoms/skeleton'
import { FilterChip } from '@/shared/components/FilterChip'
import type { CampaignsController } from '@/modules/campaigns/presentation/campaigns/hooks/useCampaigns'

const filters: { value: CampaignStatusFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'active', label: 'Activas' },
  { value: 'scheduled', label: 'Programadas' },
  { value: 'expired', label: 'Vencidas' },
]

export function CampaignFiltersSection({ campaigns }: { campaigns?: CampaignsController }) {
  if (!campaigns) {
    return (
      <div aria-hidden className="flex gap-2">
        {filters.map((filter) => (
          <Skeleton key={filter.value} className="h-9 w-24 rounded-full" />
        ))}
      </div>
    )
  }
  return (
    <div
      role="group"
      aria-label="Filtrar campañas por estado"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {filters.map((filter) => (
        <FilterChip
          key={filter.value}
          label={filter.label}
          count={campaigns.counts[filter.value]}
          isActive={campaigns.statusFilter === filter.value}
          onClick={() => campaigns.setStatusFilter(filter.value)}
        />
      ))}
    </div>
  )
}
