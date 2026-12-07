'use client'

import type { CampaignStatusFilter } from '@mitay/core/campaigns'
import { FilterChipGroup, FilterChipGroupSkeleton } from '@mitay/ui/molecules/filter-chips'
import type { CampaignsController } from '@/modules/campaigns/presentation/campaigns/hooks/useCampaigns'

const filters: { value: CampaignStatusFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'active', label: 'Activas' },
  { value: 'scheduled', label: 'Programadas' },
  { value: 'expired', label: 'Vencidas' },
]

export function CampaignFiltersSection({ campaigns }: { campaigns?: CampaignsController }) {
  if (!campaigns) {
    return <FilterChipGroupSkeleton count={filters.length} />
  }
  return (
    <FilterChipGroup
      label="Filtrar campañas por estado"
      options={filters.map((filter) => ({ ...filter, count: campaigns.counts[filter.value] }))}
      value={campaigns.statusFilter}
      onValueChange={campaigns.setStatusFilter}
      className="-mx-4 px-4 sm:mx-0 sm:flex-wrap sm:px-0"
    />
  )
}
